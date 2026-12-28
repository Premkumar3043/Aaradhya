const express = require("express");
const path = require("node:path");
const db = require("./db").pool();
const { validate } = require("../choices");
const { FAQS } = require("./seed");
const app = express();
app.use(express.json({ limit: "16kb" }));
app.use(express.static(path.join(__dirname, "../docs")));

app.get("/api/catalog", async (req, res) => {
  const [temples] = await db.query("SELECT id,name,details FROM temples ORDER BY sort_order");
  const [packages] = await db.query("SELECT id,title,price,details FROM packages ORDER BY sort_order");
  const [stops] = await db.query("SELECT * FROM package_temples ORDER BY stop_number");
  if (!temples.length || !packages.length) return res.status(503).json({ error: "Run npm run setup." });
  res.json({
    temples: temples.map(({ details, id, name }) => ({ ...details, id, name })),
    packages: packages.map(({ details, id, title, price }) => ({
      ...details,
      id,
      title,
      price,
      temples: stops.filter((s) => s.package_id === id).map((s) => s.temple_id),
    })),
    faqs: FAQS,
  });
});

app.post("/api/enquiries", async (req, res) => {
  const d = req.body || {};
  for (let step = 1; step <= 7; step++) {
    const error = validate(d, step);
    if (error) return res.status(400).json({ error, step });
  }
  const route = d.destination.startsWith("pkg:");
  const [result] = await db.execute(
    "INSERT INTO enquiries (temple_id, package_id, start_date, end_date, flexible, adults, children, seniors, travel, stay, needs, preferred_language, notes, traveller_name, contact, consent) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
    [
      route ? null : d.destination,
      route ? d.destination.slice(4) : null,
      d.flexible ? null : d.start,
      d.flexible ? null : d.end || null,
      d.flexible,
      d.adults,
      d.children,
      d.seniors,
      d.travel,
      d.stay,
      JSON.stringify(d.needs),
      d.language,
      d.notes.trim(),
      d.name.trim(),
      d.contact.trim(),
      d.consent,
    ],
  );
  res.status(201).json({ id: result.insertId });
});

app.use((err, req, res, next) => {
  if (err.code === "ER_NO_REFERENCED_ROW_2")
    return res.status(400).json({ error: "Choose a listed destination.", step: 1 });
  if (err.status === 400 || err.status === 413)
    return res.status(err.status).json({ error: "Invalid request." });
  console.error(err.code || err.message);
  res.status(503).json({ error: "Database unavailable. Check MySQL and try again." });
});

if (require.main === module) {
  const port = Number(process.env.PORT || 5500);
  db.query("SELECT id FROM temples LIMIT 1")
    .then(() => {
      app.listen(port, "127.0.0.1", () => console.log("Aaradhya running at http://127.0.0.1:" + port));
    })
    .catch((error) => {
      console.error(error.message, "Check .env, start MySQL and run npm run setup.");
      process.exit(1);
    });
}
module.exports = { app, db };
