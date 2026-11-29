const connection = require('./db/dbConnect');

connection.query('SELECT NOW() AS db_time', (err, results) => {
  if (err) {
    console.error('쿼리 실행 중 오류 발생:', err.message);
    process.exitCode = 1;
    return;
  }
  console.log('현재 시간:', results);
});

connection.end();
