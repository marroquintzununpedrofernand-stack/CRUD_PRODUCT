import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import pool from "../db.js";

dotenv.config();

const router = express.Router();

// Registrar usuario
router.post("/register", async (req, res) => {
  try {
    const { nombre, email, contraseña } = req.body;

    const usuarioExistente = await pool.query("SELECT * FROM usuarios WHERE email = $1", [email]);
    if (usuarioExistente.rows.length > 0) {
      return res.status(400).json({ mensaje: "El usuario ya existe" });
    }

    const salt = await bcrypt.genSalt(10);
    const contraseñaEncriptada = await bcrypt.hash(contraseña, salt);

    await pool.query(
      "INSERT INTO usuarios (nombre, email, contraseña) VALUES ($1, $2, $3)",
      [nombre, email, contraseñaEncriptada]
    );

    res.status(201).json({ mensaje: "Usuario registrado correctamente " });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al registrar usuario" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, contraseña } = req.body;

    const resultado = await pool.query("SELECT * FROM usuarios WHERE email = $1", [email]);
    if (resultado.rows.length === 0) {
      return res.status(400).json({ mensaje: "Usuario no encontrado" });
    }

    const usuario = resultado.rows[0];
    const esValida = await bcrypt.compare(contraseña, usuario.contraseña);

    if (!esValida) {
      return res.status(400).json({ mensaje: "Contraseña incorrecta" });
    }

    const token = jwt.sign({ id: usuario.id, email: usuario.email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ mensaje: "Login exitoso ", token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al iniciar sesión" });
  }
});

export default router;
