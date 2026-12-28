const fs = require("node:fs");
const mysql = require("mysql2/promise");
const { config, database } = require("./db");
const { TEMPLES, PACKAGES } = require("./seed");

async function setup() {
  const db = await mysql.createConnection(config);
  try {
    await db.query("CREATE DATABASE IF NOT EXISTS ?? CHARACTER SET utf8mb4", [database]);
    await db.query("USE ??", [database]);
    const schema = fs.readFileSync(__dirname + "/schema.sql", "utf8");
    for (const sql of schema.split(";")) if (sql.trim()) await db.query(sql);
    await db.beginTransaction();
    for (const [i, { id, name, ...details }] of TEMPLES.entries()) {
      await db.execute("INSERT INTO temples VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE id=id", [
        id,
        name,
        i,
        JSON.stringify(details),
      ]);
    }
    for (const [i, { id, title, price, temples, ...details }] of PACKAGES.entries()) {
      await db.execute("INSERT INTO packages VALUES (?,?,?,?,?) ON DUPLICATE KEY UPDATE id=id", [
        id,
        title,
        price,
        i,
        JSON.stringify(details),
      ]);
      for (const [index, temple] of temples.entries()) {
        await db.execute(
          "INSERT INTO package_temples VALUES (?,?,?) ON DUPLICATE KEY UPDATE stop_number=stop_number",
          [id, temple, index + 1],
        );
      }
    }
    await db.commit();
    console.log("Database ready:", database);
  } catch (error) {
    await db.rollback();
    throw error;
  } finally {
    await db.end();
  }
}
setup().catch((error) => {
  console.error("Check MySQL and .env settings.", error.message);
  process.exitCode = 1;
});
