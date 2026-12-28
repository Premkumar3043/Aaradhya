const test = require("node:test");
const assert = require("node:assert/strict");
const { app, db } = require("./index");
test("MySQL catalogue, validation and enquiry persistence", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const base = "http://127.0.0.1:" + server.address().port + "/api/";
  t.after(async () => {
    server.close();
    await db.end();
  });
  const catalog = await (await fetch(base + "catalog")).json();
  assert.ok(catalog.temples.length >= 9);
  assert.ok(catalog.packages.length >= 5);
  assert.deepEqual(catalog.packages.find((p) => p.id === "andhra").temples, [
    "tirumala",
    "srisailam",
    "vijayawada",
  ]);
  const data = {
    destination: "tirumala",
    flexible: true,
    adults: 1,
    children: 1,
    seniors: 0,
    travel: "Train",
    stay: null,
    needs: [],
    language: "English",
    notes: "Sample",
    name: "Example",
    contact: "demo@example.com",
    consent: true,
  };
  const send = (patch) =>
    fetch(base + "enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, ...patch }),
    });
  for (const patch of [
    { consent: false },
    { destination: "missing" },
    { adults: 0 },
    { contact: "bad" },
    { flexible: false, start: "2099-02-31", end: "" },
  ]) {
    assert.equal((await send(patch)).status, 400);
  }
  for (const patch of [
    {},
    { destination: "pkg:andhra", flexible: false, start: "2099-08-23", end: "2099-08-24" },
  ]) {
    const result = await send(patch);
    assert.equal(result.status, 201);
    const { id } = await result.json();
    try {
      const [[row]] = await db.execute("SELECT * FROM enquiries WHERE id=?", [id]);
      assert.equal(row.temple_id, patch.destination ? null : "tirumala");
      assert.equal(row.package_id, patch.destination ? "andhra" : null);
      assert.equal(row.start_date, patch.start || null);
      assert.equal(row.contact, data.contact);
    } finally {
      await db.execute("DELETE FROM enquiries WHERE id=?", [id]);
    }
  }
});
