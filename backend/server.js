import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import usuariosRoutes from "./routes/usuarios.js";
import productosRoutes from "./routes/productos.js";

dotenv.config(); // Carga el .env (debe estar dentro del backend)
const app = express();

// Configurar middlewares
app.use(cors());
app.use(express.json());

// Rutas API
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/productos", productosRoutes);

// Manejo de archivos públicos (frontend)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "../public")));

// Servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
