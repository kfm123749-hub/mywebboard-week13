require('dotenv').config();
const mysql = require('mysql2/promise');

const connectionPool = mysql.createPool({
  host: process.env.DBHOST,
  user: process.env.DBUSER,
  password: process.env.DBPASSWD,
  database: process.env.DATABASE,
  connectionLimit: 5,
});

module.exports = connectionPool;
