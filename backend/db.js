const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL must be set before starting the backend.');
}

const databaseHost = new URL(process.env.DATABASE_URL).hostname;
const isRailwayDatabase = ['rlwy.net', 'railway.app'].some(
  (domain) => databaseHost === domain || databaseHost.endsWith(`.${domain}`)
);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' || isRailwayDatabase
    ? { rejectUnauthorized: false }
    : false
});

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error);
});

module.exports = pool;
