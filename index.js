import express from "express";
import cors from "cors"; // Importamos el middleware CORS para manejar solicitudes desde diferentes orígenes
import productRouter from "./src/routers/products.router.js"; // Importamos el router de productos
import userRouter from "./src/routers/users.router.js"; // Importamos el router de usuarios

const app = express(); // Creamos una instancia de la aplicación Express

app.use(express.json()); // Middleware para parsear el cuerpo de las solicitudes como JSON
app.use(cors()); // Habilitamos CORS para permitir solicitudes desde diferentes orígenes

// Ruta raíz para verificar que el servidor está funcionando
app.get("/", (req, res) => {
  res.send(
    `<h1>API de Productos</h1>
    <p>Servidor funcionando correctamente</p>`,
  );
});

// Usamos los routers para manejar las rutas de productos y usuarios
app.use("/api/products", productRouter); // Usamos el router de productos con el prefijo /api
app.use("/api/users", userRouter); // Usamos el router de usuarios con el prefijo /api

app.get("/up", (req, res) => {
  res.json({
    status: "ok",
    message: "Servidor activo",
  });
});

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
}); // Middleware para manejar rutas no encontradas

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
