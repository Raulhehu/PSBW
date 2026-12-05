const fs = require('node:fs');
const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'astronomia.sqlite');
const datosPath = path.join(__dirname, '..', 'material_apoyo', 'ejercicio08', 'datos.json');
const db = new sqlite3.Database(dbPath);

function runSql(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve(this);
    });
  });
}

function getSql(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

function allSql(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

async function prepararBase() {
  await runSql('PRAGMA foreign_keys = ON');
  const pragma = await getSql('PRAGMA foreign_keys');
  if (!pragma || pragma.foreign_keys !== 1) {
    throw new Error('Las claves foráneas no están habilitadas.');
  }

  await runSql(`
    CREATE TABLE IF NOT EXISTS constelaciones (
      id INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL UNIQUE CHECK(length(trim(nombre)) > 0)
    )
  `);

  await runSql(`
    CREATE TABLE IF NOT EXISTS estrellas (
      id INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL CHECK(length(trim(nombre)) > 0),
      brillo_registrado REAL NOT NULL CHECK(brillo_registrado >= 0),
      constelacion_id INTEGER NOT NULL,
      FOREIGN KEY (constelacion_id) REFERENCES constelaciones(id)
    )
  `);

  const datos = JSON.parse(fs.readFileSync(datosPath, 'utf8'));

  for (const c of datos.constelaciones) {
    await runSql(
      'INSERT OR IGNORE INTO constelaciones (id, nombre) VALUES (?, ?)',
      [c.id, c.nombre]
    );
  }

  for (const e of datos.estrellas) {
    await runSql(
      'INSERT OR IGNORE INTO estrellas (id, nombre, brillo_registrado, constelacion_id) VALUES (?, ?, ?, ?)',
      [e.id, e.nombre, e.brillo_registrado, e.constelacion_id]
    );
  }

  return pragma.foreign_keys;
}

async function resumenConstelaciones() {
  const sql = `
    SELECT
      c.id,
      c.nombre,
      COUNT(e.id) AS cantidad_estrellas,
      AVG(e.brillo_registrado) AS promedio_brillo
    FROM constelaciones c
    LEFT JOIN estrellas e ON e.constelacion_id = c.id
    GROUP BY c.id, c.nombre
    ORDER BY c.id ASC
  `;
  return allSql(sql);
}

async function ejecutarPruebas() {
  try {
    // Primera preparación
    const fkEstado = await prepararBase();
    console.log('PRAGMA foreign_keys activo:', fkEstado);

    console.log('\n1) Resumen tras primera preparación:');
    console.log(await resumenConstelaciones());

    // Segunda preparación (verifica que no duplique datos)
    await prepararBase();
    console.log('\n2) Resumen tras segunda preparación (cantidades iguales):');
    console.log(await resumenConstelaciones());

    // Intento de inserción con constelacion_id = 999
    console.log('\n3) Intentando insertar estrella en constelación inexistente (999)...');
    try {
      await runSql(
        'INSERT INTO estrellas (nombre, brillo_registrado, constelacion_id) VALUES (?, ?, ?)',
        ['Estrella Fantasma', 3.5, 999]
      );
    } catch (err) {
      console.log('Error de clave foránea capturado:', err.message);
    }

    const verificacion = await allSql('SELECT * FROM estrellas WHERE constelacion_id = 999');
    console.log('Filas encontradas con constelacion_id = 999:', verificacion);
  } finally {
    db.close();
  }
}
 
ejecutarPruebas();