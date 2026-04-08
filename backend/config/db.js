import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'tontine_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test simple
pool.getConnection()
  .then(conn => {
    console.log('Base de donnees connectee via db.js');
    conn.release();
  })
  .catch(err => console.error('Erreur de connexion DB:', err.message));

export default pool;
