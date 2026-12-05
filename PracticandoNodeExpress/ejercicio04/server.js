const express = require('express');
const operacionesRouter = require('./operaciones.router');

const app = express();
const PORT = 3004;

app.use('/api/operaciones', operacionesRouter);

// Ruta inexistente -> 404 en JSON
app.use((req, res) => {
  return res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Middleware central de manejo de errores (4 parámetros)
app.use((err, req, res, next) => {
  if (err && err.status) {
    return res.status(err.status).json({ error: err.message });
  }

  return res.status(500).json({ error: 'Error interno del servidor.' });
});
 
app.listen(PORT, () => {
  console.log(`Ejercicio 4 escuchando en http://localhost:${PORT}`);
});