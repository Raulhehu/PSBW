const express = require('express');

const app = express();
const PORT = 3001;

app.use(express.json());

app.post('/api/duraciones', (req, res) => {
  const { segundos } = req.body || {};

  if (!Array.isArray(segundos) || segundos.length === 0) {
    return res.status(400).json({
      error: 'La propiedad "segundos" debe ser un arreglo no vacío.'
    });
  }

  const errores = [];

  for (let i = 0; i < segundos.length; i++) {
    const valor = segundos[i];

    if (typeof valor !== 'number') {
      errores.push({ indice: i, valor, motivo: 'Debe ser de tipo number' });
    } else if (!Number.isFinite(valor)) {
      errores.push({ indice: i, valor, motivo: 'Debe ser un número finito' });
    } else if (!Number.isInteger(valor)) {
      errores.push({ indice: i, valor, motivo: 'Debe ser un número entero' });
    } else if (!Number.isSafeInteger(valor)) {
      errores.push({ indice: i, valor, motivo: 'Fuera del rango de enteros seguros' });
    } else if (valor < 0) {
      errores.push({ indice: i, valor, motivo: 'Debe ser mayor o igual a cero' });
    }
  }

  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }
 
  const resultados = segundos.map((total) => {
    const horas = Math.floor(total / 3600);
    const minutos = Math.floor((total % 3600) / 60);
    const segRestantes = total % 60;

    return {
      segundosOriginales: total,
      horas,
      minutos,
      segundos: segRestantes
    };
  });

  return res.status(200).json({ resultados });
});

app.listen(PORT, () => {
  console.log(`Ejercicio 1 escuchando en http://localhost:${PORT}`);
});