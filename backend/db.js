const mysql = require("mysql2");
//const config = require("./config");

// Create the connection pool.
const pool = mysql.createPool({
  host: "192.168.0.247",
  user: "W2_89692_Aditya",
  password: "manager",
  database:  "bookshop_db",
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10, // max idle connections,
  idleTimeout: 60000, // idle connections timeout,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

module.exports = pool;
