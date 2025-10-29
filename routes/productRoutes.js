import express from "express";
import pool from "../db.js";

const router = express.Router();

// Crear producto
router.post("/productos", async (req, res) => {
  try {
    const { nombre, categoria, marca, precio, stock, descripcion } = req.body;
    const result = await pool.query(
      "INSERT INTO productos (nombre, categoria, marca, precio, stock, descripcion) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [nombre, categoria, marca, precio, stock, descripcion]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al crear producto" });
  }
});

// Obtener todos los productos
router.get("/productos", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM productos ORDER BY id ASC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener productos" });
  }
});

// Actualizar producto
router.put("/productos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, categoria, marca, precio, stock, descripcion } = req.body;
    const result = await pool.query(
      "UPDATE productos SET nombre=$1, categoria=$2, marca=$3, precio=$4, stock=$5, descripcion=$6 WHERE id=$7 RETURNING *",
      [nombre, categoria, marca, precio, stock, descripcion, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar producto" });
  }
});

// Eliminar producto
router.delete("/productos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM productos WHERE id = $1", [id]);
    res.json({ message: "Producto eliminado correctamente " });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar producto" });
  }
});

export default router;
