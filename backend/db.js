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
    console.log(`Connected to MySQL database: ${process.env.DB_NAME}`);
    connection.release();
  })
  .catch(err => {
    console.error('DATABASE CONNECTION ERROR:', err.message);
    if (err.code === 'ER_BAD_DB_ERROR') {
      console.error(`ACTION REQUIRED: Database '${process.env.DB_NAME}' does not exist. Please run schema.sql.`);
    }
  });

module.exports = promisePool;
