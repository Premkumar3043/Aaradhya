// Local review tool. Keep traveller contact details off the shared screen.
const db = require("./db").pool();
async function recent() {
  try {
    const [rows] = await db.query(`
      SELECT CONCAT('AA-', e.id) AS reference,
             COALESCE(t.name,p.title) AS destination,
             e.adults + e.children + e.seniors AS travellers,
             e.travel, e.stay, e.created_at
      FROM enquiries e
      LEFT JOIN temples t ON e.temple_id=t.id
      LEFT JOIN packages p ON e.package_id=p.id
      ORDER BY e.id DESC LIMIT 10
    `);
    if (rows.length) console.table(rows);
    else console.log("No enquiries yet. Submit a sample in the planner.");
  } finally {
    await db.end();
  }
}
recent().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
