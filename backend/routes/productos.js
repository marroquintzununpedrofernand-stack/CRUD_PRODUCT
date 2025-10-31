import express from "express";
import pool from "../db.js";

const router = express.Router();

// Obtener todos los productos
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM productos ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener productos" });
  }
});

// Agregar producto
router.post("/", async (req, res) => {
  try {
    const { nombre, categoria, marca, precio, stock, descripcion } = req.body;

    const result = await pool.query(
      `INSERT INTO productos (nombre, categoria, marca, precio, stock, descripcion)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [nombre, categoria, marca, precio, stock, descripcion]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error al agregar producto:", err);
    res.status(500).json({ error: "Error al agregar producto" });
  }
});

// Actualizar producto
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, categoria, marca, precio, stock, descripcion } = req.body;

    const result = await pool.query(
      `UPDATE productos
       SET nombre=$1, categoria=$2, marca=$3, precio=$4, stock=$5, descripcion=$6
       WHERE id=$7
       RETURNING *`,
      [nombre, categoria, marca, precio, stock, descripcion, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error al actualizar producto:", err);
    res.status(500).json({ error: "Error al actualizar producto" });
  }
});

//  Eliminar producto
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM productos WHERE id = $1", [id]);
    res.json({ message: "Producto eliminado correctamente" });
  } catch (err) {
    console.error("Error al eliminar producto:", err);
    res.status(500).json({ error: "Error al eliminar producto" });
  }
});

export default router;
