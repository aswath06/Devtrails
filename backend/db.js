const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Explicitly handle pool connection errors
const promisePool = pool.promise();

promisePool.getConnection()
  .then(connection => {
    console.log(`✅ DATABASE SUCCESS: Connected to '${process.env.DB_NAME}' as '${process.env.DB_USER}'`);
    connection.release();
  })
  .catch(err => {
    console.error('❌ DATABASE ERROR:', err.message);
    if (err.code === 'ER_BAD_DB_ERROR') {
      console.error(`👉 ACTION REQUIRED: Database '${process.env.DB_NAME}' does not exist. Please run schema.sql.`);
    } else if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error(`👉 ACTION REQUIRED: Access denied for user '${process.env.DB_USER}'. Please check your DB_PASS.`);
    } else {
      console.error(`👉 Potential issues: DB_HOST='${process.env.DB_HOST}', PORT default 3306. Is MySQL running?`);
    }
  });

module.exports = promisePool;
