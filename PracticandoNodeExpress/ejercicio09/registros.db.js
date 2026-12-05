const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'registros.sqlite');
const db = new sqlite3.Database(dbPath);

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

async function consultarRegistros({ estacion, minimo, maximo, pagina, limite }) {
  const condiciones = [];
  const params = [];

  if (estacion !== undefined) {
    condiciones.push('LOWER(estacion) = LOWER(?)');
    params.push(estacion);
  }

  if (minimo !== undefined) {
    condiciones.push('temperatura >= ?');
    params.push(minimo);
  }

  if (maximo !== undefined) {
    condiciones.push('temperatura <= ?');
    params.push(maximo);
  }

  const where = condiciones.length > 0 ? `WHERE ${condiciones.join(' AND ')}` : '';

  const filaTotal = await getSql(`SELECT COUNT(*) AS total FROM registros ${where}`, params);
//const filaTotal = await getSql(`SELECT COUNT(*) AS total FROM tabla_que_no_existe ${where}`, params);
  const total = filaTotal.total;

  const offset = (pagina - 1) * limite;
  const datos = await allSql(
    `SELECT id, estacion, temperatura, fecha FROM registros ${where} ORDER BY id ASC LIMIT ? OFFSET ?`,
 // `SELECT id, estacion, temperatura, fecha FROM tabla_que_no_existe ${where} ORDER BY id ASC LIMIT ? OFFSET ?`,

    [...params, limite, offset]
  );

  return { total, pagina, limite, datos };
}
 
module.exports = { consultarRegistros };