const pool = require('./db');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente');
});

app.listen(3000, () => {
  console.log('Servidor iniciado en http://localhost:3000');
});

app.get('/probar-db', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT NOW()');
    res.send(`Conexión exitosa a la base de datos Hora actual: ${resultado.rows[0].now}`);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error conectando a la base de datos');
  }
});
