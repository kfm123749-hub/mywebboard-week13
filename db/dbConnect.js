require('dotenv').config();
const mysql = require('mysql2/promise');

function createPool() {
  const { DBHOST, DBUSER, DBPASSWD, DATABASE } = process.env;
  if (!DBHOST || !DBUSER || !DATABASE) {
    throw new Error('.env에 DBHOST, DBUSER, DATABASE 및 필요한 비밀번호를 설정해 주세요.');
  }
  return mysql.createPool({
    host: DBHOST,
    user: DBUSER,
    password: DBPASSWD,
    database: DATABASE,
    connectionLimit: 5,
  });
}

module.exports = createPool;

