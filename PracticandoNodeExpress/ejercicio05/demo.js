const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'muestras.sqlite');
const db = new sqlite3.Database(dbPath);

function runSql(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve(this);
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

async function insertarLote(muestras) {
  if (!Array.isArray(muestras) || muestras.length === 0) {
    throw new Error('El lote debe ser un arreglo no vacío.');
  }

  const muestrasLimpias = [];
  for (let i = 0; i < muestras.length; i++) {
    const item = muestras[i];
    if (!item || typeof item !== 'object') {
      throw new Error(`Elemento inválido en índice ${i}.`);
    }

    const { codigo, masa_gramos } = item;

    if (typeof codigo !== 'string' || codigo.trim() === '') {
      throw new Error(`Código inválido en índice ${i}: debe ser texto no vacío.`);
    }
    if (typeof masa_gramos !== 'number' || !Number.isFinite(masa_gramos) || masa_gramos <= 0) {
      throw new Error(`Masa inválida en índice ${i}: debe ser un número finito positivo.`);
    }

    muestrasLimpias.push({ codigo: codigo.trim(), masa_gramos });
  }

  await runSql('BEGIN TRANSACTION');
  try {
    for (const m of muestrasLimpias) {
      await runSql(
        'INSERT INTO muestras (codigo, masa_gramos) VALUES (?, ?)',
        [m.codigo, m.masa_gramos]
      );
    }
    await runSql('COMMIT');
    return { insertadas: muestrasLimpias.length };
  } catch (err) {
    await runSql('ROLLBACK');
    throw err;
  }
}

async function mostrarMuestras(titulo) {
  const filas = await allSql('SELECT id, codigo, masa_gramos FROM muestras ORDER BY id ASC');
  console.log(titulo, filas);
}

async function ejecutarPruebas() {
  try {
    await mostrarMuestras('--- Estado inicial ---');

    // Caso 1: Lote correcto
    console.log('\n1) Probando lote correcto (M011, M012)...');
    const res1 = await insertarLote([
      { codigo: 'M011', masa_gramos: 1.1 },
      { codigo: 'M012', masa_gramos: 2.2 }
    ]);
    console.log('Resultado:', res1);
    await mostrarMuestras('Después del lote correcto:');

    // Caso 2: Lote con fallo UNIQUE en la segunda fila (debe revertir M010)
    console.log('\n2) Probando lote con código repetido (M010, M001)...');
    try {
      await insertarLote([
        { codigo: 'M010', masa_gramos: 1.2 },
        { codigo: 'M001', masa_gramos: 5 }
      ]);
    } catch (err) {
      console.log('Error esperado (ROLLBACK ejecutado):', err.message);
    }
    await mostrarMuestras('Después del fallo UNIQUE (M010 NO debe aparecer):');

    // Caso 3: Lote con masa inválida
    console.log('\n3) Probando lote con masa inválida...');
    try {
      await insertarLote([{ codigo: 'M013', masa_gramos: -2.5 }]);
    } catch (err) {
      console.log('Error esperado por validación:', err.message);
    }
    await mostrarMuestras('Después del lote con masa inválida:');
  } finally {
    db.close();
  }
} 

ejecutarPruebas();