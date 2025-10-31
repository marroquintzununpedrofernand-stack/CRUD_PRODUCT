import express from "express";
import pool from "../db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

//  Login de usuario
router.post("/login", async (req, res) => {
  try {
    console.log("Body recibido:", req.body);

    const { usuario, password } = req.body;
    console.log("Body recibido:", req.body); 
    const result = await pool.query("SELECT * FROM usuarios WHERE usuario = $1", [usuario]);
    const user = result.rows[0];

    if (!user) {
      return res.status(400).json({ error: "Usuario no encontrado" });
    }

     console.log("Usuario en BD:", user);
    //  Comparar contraseñas (el campo correcto es 'password')
    const isMatch = await bcrypt.compare(password, user.password);
     console.log("Resultado de comparación bcrypt:", isMatch); 
    if (!isMatch) {
      return res.status(400).json({ error: "Contraseña incorrecta" });
    }

    //  Generar token JWT
    const token = jwt.sign(
      { id: user.id, usuario: user.usuario },
      "CLAVE_SECRETA",
      { expiresIn: "7d" }
    );

    res.json({ message: "Login exitoso", token });
  } catch (err) {
    console.error("Error en /login:", err.message);
    res.status(500).json({ error: "Error en el servidor" });
  }
});

export default router;
