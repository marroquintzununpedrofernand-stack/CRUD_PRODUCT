// routes/productos.js
import express from "express";
import pool from "../db.js";

const router = express.Router();

// Crear producto
router.post("/", async (req, res) => {
  try {
    const { nombre, categoria, marca, precio } = req.body;
    await pool.query(
      "INSERT INTO productos (nombre, categoria, marca, precio) VALUES ($1, $2, $3, $4)",
      [nombre, categoria, marca, precio]
    );
    res.status(201).json({ mensaje: "Producto agregado correctamente " });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al agregar el producto" });
  }
});

// Leer todos los productos
router.get("/", async (req, res) => {
  try {
    const resultado = await pool.query("SELECT * FROM productos ORDER BY id ASC");
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al obtener productos" });
  }
});

// Actualizar producto
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, categoria, marca, precio } = req.body;
    await pool.query(
      "UPDATE productos SET nombre=$1, categoria=$2, marca=$3, precio=$4 WHERE id=$5",
      [nombre, categoria, marca, precio, id]
    );
    res.json({ mensaje: "Producto actualizado correctamente " });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al actualizar el producto" });
  }
});

// Eliminar producto
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM productos WHERE id=$1", [id]);
    res.json({ mensaje: "Producto eliminado correctamente " });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al eliminar el producto" });
  }
});

export default router;
