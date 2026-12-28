require("dotenv").config();
const mysql = require("mysql2/promise");

const database = process.env.DB_NAME || "aaradhya";

const config = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  charset: "utf8mb4",
  dateStrings: true,

  serverPublicKey: `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAxtRpoQLQTRKb/Sat9+7S
ei7hWDCV0mJctzKy70Yyti/ph7BtofpII59mFgy5TTXeiHplfEnq4UzGv/PNfTE3
7qw7fMDZ9nZB1h8PrHwAbYQQkfvyFStqUtcGnBtw0Rb7y3DF5DjKunUlchcBysNP
ynasdQlULTdGt+PRs0zhQV0YwsURFRc+ecp9E4IWihEPsPKLgQC5TjJZhH4gKSY/
w2Uj3N7430poJZnkBLxZgEydu+OJJpSAB6lxHc9lAHNk4KzIZQ9mbcJrpGYcRvba
xha2OduNASvShKWRUmS1g9ENMQS33elW7rpDsJmNvyy7EjbdlXvq8/H6ap1C3wTt
YwIDAQAB
-----END PUBLIC KEY-----`
};

function pool() {
  return mysql.createPool({
    ...config,
    database,
    connectionLimit: 6
  });
}

module.exports = { config, database, pool };