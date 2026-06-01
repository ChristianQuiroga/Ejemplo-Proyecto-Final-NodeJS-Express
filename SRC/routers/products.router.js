import { Router } from "express"; // Importamos el router de Express

const router = Router(); // Creamos una instancia del router

import {
  getProducts,
  getProductById,
  createProduct,
  deleteProduct,
} from "../controllers/products.controller.js"; // Importamos el controlador para obtener productos

// Prefijo: /api/products

router.get("/", getProducts); // Ruta para obtener todos los productos, utilizando el controlador importado
router.get("/:id", getProductById); // Ruta para obtener un producto por su ID, utilizando el controlador importado
router.post("/", createProduct); // Ruta para crear un nuevo producto, utilizando el controlador importado
router.delete("/:id", deleteProduct); // Ruta para eliminar un producto por su ID, utilizando el controlador importado

export default router; // Exportamos el router para usarlo en otros archivos
