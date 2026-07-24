import express from "express";
import productRouter from "./routes/product.routes.js";
import categoryRouter from "./routes/category.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    messaje: "Saludo de la API",
    data: [],
    errors: [],
  });
})

app.use("/products", productRouter);
app.use("/categories", categoryRouter);

export default app;

// 1. Metodo Get
// http://localhost:3000/categories

// 2. Obtener una categoría por ID (GET)
// - Método: GET
// - URL: http://localhost:3000/categories/1

// 3. Crear una nueva categoría (POST)
// - Método: POST
// - URL: http://localhost:3000/categories
// - Configuración en Postman:
// 1. Selecciona la pestaña Body (debajo de la barra de direcciones de la petición).
// 2. Elige la opción raw.
// 3. En el extremo derecho de esa fila de opciones, cambia Text por JSON.
// 4. Pega el siguiente cuerpo en el editor:
// {
//   "name": "Consolas de Videojuegos"
// }

// 4. Actualizar una categoría existente (PUT)
// - Método: PUT
// - URL: http://localhost:3000/categories/8 (donde 8 es el ID que deseas modificar)
// - Configuración en Postman (Body -> raw -> JSON):
// {
//   "name": "Consolas y Retro-Gaming"
// }



// 5. Eliminar una categoría (DELETE - Reto de Integridad)
// - Método: DELETE
// - URL: http://localhost:3000/categories/1 (Intentando borrar la categoría "Computadoras y Laptops" que tiene productos)
// - Resultado esperado: Retornará un código 409 Conflict con el mensaje "No se puede eliminar la categoría porque tiene al menos un recurso vinculado".
// - URL: http://localhost:3000/categories/8 (Intentando borrar la nueva categoría que creaste, la cual no tiene productos)
// - Resultado esperado: Retornará un código 200 OK con el mensaje "Categoría eliminada correctamente".