const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'observaciones.sqlite');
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

async function buscarObservaciones({ categoria, texto, pagina = 1, limite = 5 } = {}) {
  if (typeof pagina !== 'number' || !Number.isInteger(pagina) || pagina < 1) {
    throw new Error('La página debe ser un número entero mayor o igual a 1.');
  }

  if (typeof limite !== 'number' || !Number.isInteger(limite) || limite < 1 || limite > 20) {
    throw new Error('El límite debe ser un número entero entre 1 y 20.');
  }

  const condiciones = [];
  const params = [];

  if (categoria !== undefined && categoria !== '') {
    if (typeof categoria !== 'string') {
      throw new Error('La categoría debe ser texto.');
    }
    condiciones.push('categoria = ?');
    params.push(categoria.trim());
  }

  if (texto !== undefined && texto !== '') {
    if (typeof texto !== 'string') {
      throw new Error('El texto debe ser una cadena.');
    }
    condiciones.push('descripcion LIKE ?');
    params.push(`%${texto.trim()}%`);
  }

  const where = condiciones.length > 0 ? `WHERE ${condiciones.join(' AND ')}` : '';

  const filaTotal = await getSql(`SELECT COUNT(*) AS total FROM observaciones ${where}`, params);
  const total = filaTotal.total;

  const offset = (pagina - 1) * limite;
  const datos = await allSql(
    `SELECT id, categoria, descripcion, fecha FROM observaciones ${where} ORDER BY id ASC LIMIT ? OFFSET ?`,
    [...params, limite, offset]
  );

  return { total, pagina, limite, datos };
}

async function ejecutarPruebas() {
  try {
    // Caso 1: Ejemplo de referencia (debe dar total=5, ids 6 y 10)
    console.log('1) categoria="flora", texto="hojas", pagina=2, limite=2:');
    const r1 = await buscarObservaciones({
      categoria: 'flora',
      texto: 'hojas',
      pagina: 2,
      limite: 2
    });
    console.log(JSON.stringify(r1, null, 2));

    // Caso 2: Página fuera de rango (conserva total=5, datos=[])
    console.log('\n2) Página sin filas (pagina=5):');
    const r2 = await buscarObservaciones({
      categoria: 'flora',
      texto: 'hojas',
      pagina: 5,
      limite: 2
    });
    console.log(JSON.stringify(r2, null, 2));

    // Caso 3: Sin coincidencias (total=0, datos=[])
    console.log('\n3) Sin coincidencias (categoria="clima"):');
    const r3 = await buscarObservaciones({ categoria: 'clima' });
    console.log(JSON.stringify(r3, null, 2));

    // Caso 4: Paginación inválida
    console.log('\n4) Paginación inválida (pagina=0, limite=25):');
    try {
      await buscarObservaciones({ pagina: 0, limite: 25 });
    } catch (err) {
      console.log('Error esperado:', err.message);
    }
  } finally {
    db.close();
  }
}
 
ejecutarPruebas();