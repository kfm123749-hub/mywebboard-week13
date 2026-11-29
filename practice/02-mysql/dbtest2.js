const pool = require('./db/dbConnect2');

async function getCurTime() {
  try {
    const [results] = await pool.query('SELECT NOW() AS db_time');
    console.log('현재 시간:', results);
  } catch (err) {
    console.error('쿼리 실행 중 오류 발생:', err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

getCurTime();
