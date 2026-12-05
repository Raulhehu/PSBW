const express = require('express');
const { consultarRegistros } = require('./registros.db');

const app = express();
const PORT = 3009;

function leerNumeroOpcional(valor, nombre) {
  if (valor === undefined) return { ok: true, valor: undefined };
  if (Array.isArray(valor)) {
    return { ok: false, error: `El parámetro "${nombre}" no puede repetirse.` };
  }
  if (typeof valor !== 'string' || valor.trim() === '') {
    return { ok: false, error: `El parámetro "${nombre}" no puede estar vacío.` };
  }

  const num = Number(valor.trim());
  if (!Number.isFinite(num)) {
    return { ok: false, error: `El parámetro "${nombre}" debe ser un número finito.` };
  }

  return { ok: true, valor: num };
}

function leerEnteroOpcional(valor, nombre, defecto, min, max) {
  if (valor === undefined) return { ok: true, valor: defecto };
  if (Array.isArray(valor)) {
    return { ok: false, error: `El parámetro "${nombre}" no puede repetirse.` };
  }
  if (typeof valor !== 'string' || valor.trim() === '') {
    return { ok: false, error: `El parámetro "${nombre}" no puede estar vacío.` };
  }

  const num = Number(valor.trim());
  if (!Number.isInteger(num)) {
    return { ok: false, error: `El parámetro "${nombre}" debe ser un número entero.` };
  }
  if (num < min || (max !== undefined && num > max)) {
    const rango = max !== undefined ? `entre ${min} y ${max}` : `mayor o igual a ${min}`;
    return { ok: false, error: `El parámetro "${nombre}" debe estar ${rango}.` };
  }

  return { ok: true, valor: num };
}

app.get('/api/registros', async (req, res) => {
  const { estacion, minimo, maximo, pagina, limite } = req.query;

  let estacionLimpia;
  if (estacion !== undefined) {
    if (Array.isArray(estacion) || typeof estacion !== 'string' || estacion.trim() === '') {
      return res.status(400).json({ error: 'El parámetro "estacion" es inválido.' });
    }
    estacionLimpia = estacion.trim();
  }

  const minRes = leerNumeroOpcional(minimo, 'minimo');
  if (!minRes.ok) return res.status(400).json({ error: minRes.error });

  const maxRes = leerNumeroOpcional(maximo, 'maximo');
  if (!maxRes.ok) return res.status(400).json({ error: maxRes.error });

  if (minRes.valor !== undefined && maxRes.valor !== undefined && minRes.valor > maxRes.valor) {
    return res.status(400).json({ error: 'El parámetro "minimo" no puede ser mayor que "maximo".' });
  }

  const pagRes = leerEnteroOpcional(pagina, 'pagina', 1, 1);
  if (!pagRes.ok) return res.status(400).json({ error: pagRes.error });

  const limRes = leerEnteroOpcional(limite, 'limite', 5, 1, 20);
  if (!limRes.ok) return res.status(400).json({ error: limRes.error });

  try {
    const resultado = await consultarRegistros({
      estacion: estacionLimpia,
      minimo: minRes.valor,
      maximo: maxRes.valor,
      pagina: pagRes.valor,
      limite: limRes.valor
    });
    return res.status(200).json(resultado);
  } catch (err) {
    return res.status(500).json({ error: 'Error interno al consultar los registros.' });
  }
});

app.use((req, res) => {
  return res.status(404).json({ error: 'Ruta no encontrada.' });
});
 
app.listen(PORT, () => {
  console.log(`Ejercicio 9 escuchando en http://localhost:${PORT}`);
});