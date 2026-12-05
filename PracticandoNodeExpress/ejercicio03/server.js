const express = require('express');

const app = express();
const PORT = 3003;

app.use(express.json());

function validarCoordenadas(req, res, next) {
  const cuerpo = req.body;
  const errores = [];

  if (!cuerpo || typeof cuerpo !== 'object' || Array.isArray(cuerpo)) {
    return res.status(400).json({
      errores: [
        { campo: 'latitud', motivo: 'Es obligatoria y debe ser un número finito' },
        { campo: 'longitud', motivo: 'Es obligatoria y debe ser un número finito' }
      ]
    });
  }

  const { latitud, longitud } = cuerpo;

  if (latitud === undefined) {
    errores.push({ campo: 'latitud', motivo: 'La latitud es obligatoria' });
  } else if (typeof latitud !== 'number' || !Number.isFinite(latitud)) {
    errores.push({ campo: 'latitud', motivo: 'La latitud debe ser un número finito' });
  } else if (latitud < -90 || latitud > 90) {
    errores.push({ campo: 'latitud', motivo: 'La latitud debe estar entre -90 y 90' });
  }

  if (longitud === undefined) {
    errores.push({ campo: 'longitud', motivo: 'La longitud es obligatoria' });
  } else if (typeof longitud !== 'number' || !Number.isFinite(longitud)) {
    errores.push({ campo: 'longitud', motivo: 'La longitud debe ser un número finito' });
  } else if (longitud < -180 || longitud > 180) {
    errores.push({ campo: 'longitud', motivo: 'La longitud debe estar entre -180 y 180' });
  }

  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }
 
  return next();
}

app.post('/api/coordenadas', validarCoordenadas, (req, res) => {
  const { latitud, longitud } = req.body;

  return res.status(200).json({
    valida: true,
    coordenadas: { latitud, longitud }
  });
});

app.listen(PORT, () => {
  console.log(`Ejercicio 3 escuchando en http://localhost:${PORT}`);
});