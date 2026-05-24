const mysql = require('mysql2');
const dotenv = require('dotenv');
const path = require('path');

// 🛡️ Explicit path binding ensures the parent or local root .env is read cleanly
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

// Create a connection pool to optimize query execution lines
const pool = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'lspu_erdms', // ✨ Fallback string safety line
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool.promise();