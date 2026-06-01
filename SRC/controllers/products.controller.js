const products = [
  { id: 1, name: "Mouse", price: 12000 },
  { id: 2, name: "Teclado", price: 25000 },
  { id: 3, name: "Monitor", price: 150000 },
];

// Controladores para manejar las rutas de productos
export const getProducts = (req, res) => {
  res.json(products);
};

// Controlador para obtener un producto por su ID
export const getProductById = (req, res) => {
  const id = Number(req.params.id);
  // const { id } = req.params; // Otra forma de obtener el ID, pero es una cadena de texto

  const product = products.find((product) => product.id === id);

  // Si el producto no se encuentra, respondemos con un error 404
  if (!product) {
    return res.status(404).json({
      message: "Producto no encontrado",
    });
  }

  res.json(product);
};

// Controlador para crear un nuevo producto
export const createProduct = (req, res) => {
  const { name, price } = req.body; // Obtenemos el nombre y el precio del cuerpo de la solicitud

  if (!name || !price) {
    return res.status(400).json({
      message: "Faltan datos obligatorios",
    });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };

  products.push(newProduct); // Agregamos el nuevo producto al array de productos

  res.status(201).json(newProduct);
};

// Controlador para eliminar un producto por su ID
export const deleteProduct = (req, res) => {
  const id = Number(req.params.id); // Obtenemos el ID del producto a eliminar y lo convertimos a número

  const productIndex = products.findIndex((product) => product.id === id);

  if (productIndex === -1) {
    return res.status(404).json({
      message: "Producto no encontrado",
    });
  }

  const deletedProduct = products.splice(productIndex, 1); // Eliminamos el producto del array y obtenemos el producto eliminado

  res.json({
    message: "Producto eliminado",
    product: deletedProduct[0],
  });
};
