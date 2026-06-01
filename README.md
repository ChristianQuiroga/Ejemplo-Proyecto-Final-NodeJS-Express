# Proyecto: Ejemplo Proyecto Final (Node.js)

## Descripción

Proyecto final desarrollado como ejercicio práctico de Node.js. API REST simple para manejar productos y usuarios, creada con Express. Proyecto configurado como módulo ECMAScript (`"type": "module"`).

## Estado actual (resumen de lo hecho)

- Estructura básica del servidor con `Express`.
- Routers para productos y usuarios implementados.
- Controladores de productos con operaciones CRUD en memoria (lista estática).
- Habilitado `CORS` para permitir solicitudes desde otros orígenes.
- Scripts de arranque definidos en `package.json`.

## Estructura del repositorio

- [index.js](index.js) — Punto de entrada del servidor.
- [indexOLD.js](indexOLD.js) — Versión anterior del servidor.
- [package.json](package.json) — Metadatos, dependencias y scripts.
- [README-thunder.md](README-thunder.md) — Notas previas.
- [SRC/routers/products.router.js](SRC/routers/products.router.js) — Rutas de productos.
- [SRC/controllers/products.controller.js](SRC/controllers/products.controller.js) — Lógica de productos.
- [SRC/routers/users.router.js](SRC/routers/users.router.js) — Rutas de usuarios.

## Requisitos

- Node.js (v16+ recomendado)
- npm

## Instalación

1. Clonar o descargar el repositorio.
2. Desde la raíz del proyecto instalar dependencias:

```bash
npm install
```

## Dependencias principales

- `express` — Framework HTTP.
- `cors` — Middleware para CORS.

## Scripts útiles (definidos en `package.json`)

- `npm run start` — Inicia el servidor (`node index.js`).
- `npm run dev` — Ejecuta con `node --watch index.js` para desarrollo.
- `npm run watch` — Ejecuta `nodemon` para reinicios automáticos.

## Ejecución rápida

```bash
npm run start
# o en desarrollo
npm run dev
```

El servidor arranca por defecto en el puerto `3000` y muestra la URL en consola.

## Rutas / Endpoints disponibles

Prefijo general: `/api`

- Productos (`/api/products`)
  - `GET /api/products` — Devuelve la lista completa de productos.
    - Ejemplo de respuesta: `[{ id: 1, name: "Mouse", price: 12000 }, ...]`
  - `GET /api/products/:id` — Devuelve un producto por `id`.
    - Respuesta `404` si no existe: `{ message: "Producto no encontrado" }`.
  - `POST /api/products` — Crea un producto. Cuerpo esperado JSON: `{ "name": "...", "price": 12345 }`.
    - Responde `201` con el objeto creado.
  - `DELETE /api/products/:id` — Elimina un producto por `id`.
    - Responde con `{ message: "Producto eliminado", product: { ... } }`.

- Usuarios (`/api/users`)
  - `GET /api/users` — Devuelve un array de usuarios de ejemplo.

## Ejemplos de uso (curl)

Obtener todos los productos:

```bash
curl http://localhost:3000/api/products
```

Crear un producto:

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Auriculares","price":45000}'
```

## Notas técnicas y recomendaciones

- El almacenamiento actual de productos es en memoria (array). Para persistencia, integrar una base de datos (MongoDB, PostgreSQL, etc.).
- El proyecto está configurado con módulos ES (`import`/`export`). Mantener la opción `"type": "module"` en `package.json`.
- `CORS` está habilitado en `index.js` mediante `app.use(cors())`.

## Próximos pasos sugeridos

- Añadir validaciones más estrictas para los datos entrantes.
- Conectar una base de datos y reemplazar el almacenamiento en memoria.
- Añadir tests automatizados y un pipeline de CI.

## Autor y licencia

- Autor: CQEnriquez (según `package.json`).
- Licencia: MIT.

---

Si quieres, puedo:

- Ejecutar el servidor localmente y probar los endpoints.
- Añadir ejemplos adicionales o documentación de Swagger/OpenAPI.
