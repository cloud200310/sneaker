const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL must be set before starting the backend.');
}

<<<<<<< HEAD
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' || process.env.DATABASE_URL.includes('railway')
=======
const databaseHost = new URL(process.env.DATABASE_URL).hostname;
const isRailwayDatabase = ['rlwy.net', 'railway.app'].some(
  (domain) => databaseHost === domain || databaseHost.endsWith(`.${domain}`)
);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' || isRailwayDatabase
>>>>>>> b57d893 (feat: initialize project with workspaces and backend setup)
    ? { rejectUnauthorized: false }
    : false
});

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error);
});

module.exports = pool;
