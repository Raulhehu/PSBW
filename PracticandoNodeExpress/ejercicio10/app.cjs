const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('node:path');

const app = express();
app.use(express.json());
 
const db = new sqlite3.Database(path.join(__dirname, 'etiquetas.sqlite'));

function parsearId(valor) {
  if (typeof valor !== 'string' || !/^[1-9]\d*$/.test(valor)) {
    return null;
  }
  const id = Number(valor);
  return Number.isSafeInteger(id) ? id : null;
}

function validarNombre(cuerpo) {
  if (!cuerpo || typeof cuerpo !== 'object' || Array.isArray(cuerpo)) {
    return null;
  }
  if (typeof cuerpo.nombre !== 'string' || cuerpo.nombre.trim() === '') {
    return null;
  }
  return cuerpo.nombre.trim();
}

// 1. Búsqueda parametrizada y manejo seguro de errores
app.get('/api/etiquetas', (req, res) => {
  const { buscar } = req.query;

  if (Array.isArray(buscar)) {
    return res.status(400).json({ error: 'El parámetro "buscar" no puede repetirse.' });
  }

  const filtro = typeof buscar === 'string' ? buscar : '';
  const sql = 'SELECT id, nombre FROM etiquetas WHERE nombre LIKE ? ORDER BY id ASC';

  db.all(sql, [`%${filtro}%`], (err, filas) => {
    if (err) {
      return res.status(500).json({ error: 'Error interno al consultar etiquetas.' });
    }
    return res.status(200).json(filas);
  });
});

// 2. Registro: valida entrada, responde una sola vez dentro del callback y maneja UNIQUE (409)
app.post('/api/etiquetas', (req, res) => {
  const nombre = validarNombre(req.body);
  if (!nombre) {
    return res.status(400).json({ error: 'El campo "nombre" debe ser texto no vacío.' });
  }

  db.run('INSERT INTO etiquetas(nombre) VALUES(?)', [nombre], function (err) {
    if (err) {
      if (err.code === 'SQLITE_CONSTRAINT' || err.message.includes('UNIQUE')) {
        return res.status(409).json({ error: 'Ya existe una etiqueta con ese nombre.' });
      }
      return res.status(500).json({ error: 'Error interno al registrar la etiqueta.' });
    }

    return res.status(201).json({ id: this.lastID, nombre });
  });
});

// 3. Actualización: valida id y nombre, revisa this.changes (404 si no existe) y maneja UNIQUE (409)
app.patch('/api/etiquetas/:id', (req, res) => {
  const id = parsearId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'El id debe ser un número entero positivo.' });
  }

  const nombre = validarNombre(req.body);
  if (!nombre) {
    return res.status(400).json({ error: 'El campo "nombre" debe ser texto no vacío.' });
  }

  db.run('UPDATE etiquetas SET nombre = ? WHERE id = ?', [nombre, id], function (err) {
    if (err) {
      if (err.code === 'SQLITE_CONSTRAINT' || err.message.includes('UNIQUE')) {
        return res.status(409).json({ error: 'Ya existe una etiqueta con ese nombre.' });
      }
      return res.status(500).json({ error: 'Error interno al actualizar la etiqueta.' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Etiqueta no encontrada.' });
    }

    return res.status(200).json({ id, nombre });
  });
});

// 4. Eliminación: valida id, revisa this.changes (404 si no existe, 204 sin cuerpo si elimina)
app.delete('/api/etiquetas/:id', (req, res) => {
  const id = parsearId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'El id debe ser un número entero positivo.' });
  }

  db.run('DELETE FROM etiquetas WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error interno al eliminar la etiqueta.' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Etiqueta no encontrada.' });
    }

    return res.sendStatus(204);
  });
});

// Ruta inexistente -> 404 JSON
app.use((req, res) => {
  return res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Manejo central de JSON malformado (400) o errores inesperados (500)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'El cuerpo JSON está mal formado.' });
  }
  return res.status(500).json({ error: 'Error interno del servidor.' });
});

app.listen(3010, '127.0.0.1', () => {
  console.log('Ejercicio 10 corregido: http://127.0.0.1:3010');
});