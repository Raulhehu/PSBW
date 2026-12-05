const express = require('express');

const app = express();
const PORT = 3002;

app.use(express.json());

function esNumeroFinito(valor) {
  return typeof valor === 'number' && Number.isFinite(valor);
}

app.post('/api/estadisticas', (req, res) => {
  const { mediciones, minimo, maximo } = req.body || {};

  if (!Array.isArray(mediciones) || mediciones.length === 0) {
    return res.status(400).json({
      error: 'La propiedad "mediciones" debe ser un arreglo no vacío.'
    });
  }

  const hayDatoInvalido = mediciones.some((valor) => !esNumeroFinito(valor));
  if (hayDatoInvalido) {
    return res.status(400).json({
      error: 'Todas las mediciones deben ser números finitos.'
    });
  }

  const tieneMinimo = minimo !== undefined;
  const tieneMaximo = maximo !== undefined;

  if (tieneMinimo && !esNumeroFinito(minimo)) {
    return res.status(400).json({ error: 'El límite "minimo" debe ser un número finito.' });
  }

  if (tieneMaximo && !esNumeroFinito(maximo)) {
    return res.status(400).json({ error: 'El límite "maximo" debe ser un número finito.' });
  }

  if (tieneMinimo && tieneMaximo && minimo > maximo) {
    return res.status(400).json({
      error: 'El límite "minimo" no puede ser mayor que "maximo".'
    });
  }

  const filtradas = mediciones.filter((valor) => {
    if (tieneMinimo && valor < minimo) return false;
    if (tieneMaximo && valor > maximo) return false;
    return true;
  });

  if (filtradas.length === 0) {
    return res.status(200).json({
      cantidad: 0,
      promedio: null,
      minimo: null,
      maximo: null
    });
  }
 
  const suma = filtradas.reduce((acc, num) => acc + num, 0);
  const promedio = Number((suma / filtradas.length).toFixed(2));
  const minResultado = Math.min(...filtradas);
  const maxResultado = Math.max(...filtradas);

  return res.status(200).json({
    cantidad: filtradas.length,
    promedio,
    minimo: minResultado,
    maximo: maxResultado
  });
});

app.listen(PORT, () => {
  console.log(`Ejercicio 2 escuchando en http://localhost:${PORT}`);
});