const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: 'postgres',         // tu usuario de PostgreSQL
  host: 'localhost',
  database: 'crud_productos', // nombre de tu base
  password: '12345678',  // cámbiala por la tuya
  port: 5432
});

module.exports = pool;
