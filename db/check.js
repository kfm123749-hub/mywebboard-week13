const createPool = require('./dbConnect');

async function checkConnection() {
  const pool = createPool();
  try {
    const [rows] = await pool.query('SELECT NOW() AS server_time');
    console.log(rows[0]);
  } finally {
    await pool.end();
  }
}

checkConnection().catch(error => {
  console.error('MySQL 연결을 확인할 수 없습니다.', error.message);
  process.exitCode = 1;
});

