import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";

// Importar rutas
import usuariosRoutes from "./routes/usuarios.js";
import productRoutes from "./routes/productRoutes.js";

// Configurar variables de entorno
dotenv.config();

// Crear aplicación Express
const app = express();
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente ");
});

// Rutas
app.use("/api/usuarios", usuariosRoutes);
app.use("/api", productRoutes);

// Iniciar servidor
app.listen(3000, () => {
  console.log("Servidor iniciado en http://localhost:3000");
});
