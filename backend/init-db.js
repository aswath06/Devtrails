const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initializeDatabase() {
  console.log('🚀 Starting Database Initialization...');

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    multipleStatements: true // Crucial for running the entire schema.sql
  });

  try {
    const schemaPath = path.join(__dirname, 'schema.sql');
    if (!fs.existsSync(schemaPath)) {
      console.error('❌ Error: schema.sql not found in the backend directory.');
      process.exit(1);
    }

    const schemaSql = fs.readFileSync(schemaPath, 'utf8');

    console.log(`📡 Connecting to MySQL at ${process.env.DB_HOST}...`);
    
    // 1. Create database if it doesn't exist
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME};`);
    await connection.query(`USE ${process.env.DB_NAME};`);
    
    console.log(`🔨 Executing schema.sql into database '${process.env.DB_NAME}'...`);
    
    // 2. Run the entire schema
    await connection.query(schemaSql);

    console.log('✅ DATABASE SUCCESS: All tables created and seed data initialized.');
  } catch (err) {
    console.error('❌ DATABASE ERROR during initialization:');
    console.error(err.message);
    if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('👉 Check your DB_USER and DB_PASS in .env');
    }
  } finally {
    await connection.end();
    process.exit(0);
  }
}

initializeDatabase();
