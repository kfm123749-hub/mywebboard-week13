const { readFileSync } = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

function loadPracticeResults() {
  const examplePath = path.join(__dirname, '..', 'practice', '02-mysql', 'examples.sql');
  const database = new DatabaseSync(':memory:');

  try {
    database.exec(readFileSync(examplePath, 'utf8'));
    return {
      total: database.prepare('SELECT COUNT(*) AS total FROM sql_practice_user').get().total,
      groups: database.prepare(`
        SELECT name, COUNT(userid) AS user_count
        FROM sql_practice_user
        GROUP BY name
        ORDER BY user_count DESC, name
      `).all(),
    };
  } finally {
    database.close();
  }
}

module.exports = loadPracticeResults;
