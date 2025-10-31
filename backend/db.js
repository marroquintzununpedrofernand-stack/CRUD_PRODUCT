import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  password: "12345678",
  database: "crud_productos",
  port: 5432,
});

export default pool;
