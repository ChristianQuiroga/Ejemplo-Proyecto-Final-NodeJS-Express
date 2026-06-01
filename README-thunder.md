# Ejecutar API y usar Thunder Client

Pasos rápidos para ejecutar el servidor local y probarlo con Thunder Client (VS Code).

1. Instalar dependencias:

```
npm install
```

2. Ejecutar el servidor (puerto 3000):

```
npm start
# o para desarrollo con recarga automática
npm run dev
```

3. Importar la colección en Thunder Client:

- Abrir la extensión **Thunder Client** en VS Code.
- Click en **Collections** → **Import** → elegir `thunder-collection-postman.json` en la raíz del proyecto.

4. Probar endpoints incluidos:

- `GET http://localhost:3000/`
- `GET http://localhost:3000/products`
- `GET http://localhost:3000/products/1`
- `POST http://localhost:3000/products` (body JSON)
- `GET http://localhost:3000/up`

Notas:

- El servidor ya tiene el puerto configurado en `index.js` (3000).
- Si recibes error al ejecutar `node index.js`, asegúrate de tener `express` instalado (`npm install`).
