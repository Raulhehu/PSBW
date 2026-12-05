const express = require('express');

const router = express.Router();

function crearError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function leerNumeroQuery(valor, nombre) {
  if (valor === undefined) {
    throw crearError(400, `El parámetro "${nombre}" es obligatorio.`);
  }
  if (Array.isArray(valor)) {
    throw crearError(400, `El parámetro "${nombre}" no puede enviarse repetido.`);
  }
  if (typeof valor !== 'string' || valor.trim() === '') {
    throw crearError(400, `El parámetro "${nombre}" no puede estar vacío.`);
  }

  const numero = Number(valor.trim());
  if (!Number.isFinite(numero)) {
    throw crearError(400, `El parámetro "${nombre}" debe ser un número finito.`);
  }

  return numero;
}

router.get('/division', (req, res, next) => {
  try {
    const a = leerNumeroQuery(req.query.a, 'a');
    const b = leerNumeroQuery(req.query.b, 'b');

    if (b === 0) {
      return next(crearError(422, 'No se puede dividir entre cero.'));
    }

    return res.status(200).json({ resultado: a / b });
  } catch (err) {
    return next(err);
  }
});

router.get('/raiz', (req, res, next) => {
  try {
    const valor = leerNumeroQuery(req.query.valor, 'valor');

    if (valor < 0) {
      return next(crearError(422, 'No se puede calcular la raíz cuadrada de un número negativo.'));
    }

    return res.status(200).json({ resultado: Math.sqrt(valor) });
  } catch (err) {
    return next(err);
  }
});
 
module.exports = router;