const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'paquetes.sqlite');
const db = new sqlite3.Database(dbPath);

const ESTADOS_PERMITIDOS = ['recibido', 'clasificado', 'despachado'];
const ESTADO_ANTERIOR = {
  clasificado: 'recibido',
  despachado: 'clasificado'
};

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

async function cambiarEstado(id, nuevoEstado) {
  if (typeof id !== 'number' || !Number.isInteger(id) || id <= 0) {
    throw new Error('El id debe ser un entero positivo.');
  }

  if (typeof nuevoEstado !== 'string' || !ESTADOS_PERMITIDOS.includes(nuevoEstado)) {
    throw new Error(`Estado no permitido. Usa: ${ESTADOS_PERMITIDOS.join(', ')}.`);
  }

  const estadoEsperado = ESTADO_ANTERIOR[nuevoEstado];

  if (estadoEsperado) {
    const info = await runSql(
      'UPDATE paquetes SET estado = ? WHERE id = ? AND estado = ?',
      [nuevoEstado, id, estadoEsperado]
    );

    if (info.changes === 1) {
      return { resultado: 'actualizado', id, estado: nuevoEstado };
    }
  }

  const paquete = await getSql('SELECT id, codigo, estado FROM paquetes WHERE id = ?', [id]);
  if (!paquete) {
    return { resultado: 'no_encontrado', id };
  }

  return {
    resultado: 'transicion_invalida',
    id,
    estadoActual: paquete.estado,
    intento: nuevoEstado
  };
}

async function mostrarPaquetes(titulo) {
  const filas = await allSql('SELECT id, codigo, estado FROM paquetes ORDER BY id ASC');
  console.log(titulo, filas);
}

async function ejecutarPruebas() {
  try {
    await mostrarPaquetes('--- Estado inicial ---');

    // Caso 1: id 1 de recibido a clasificado -> permitido
    console.log('\n1) Cambiar id 1 a "clasificado":');
    console.log(await cambiarEstado(1, 'clasificado'));
    await mostrarPaquetes('Estado actual:');

    // Caso 2: id 2 de clasificado a recibido -> transición inválida
    console.log('\n2) Cambiar id 2 a "recibido" (retroceso):');
    console.log(await cambiarEstado(2, 'recibido'));
    await mostrarPaquetes('Estado actual (id 2 no debe cambiar):');

    // Caso 3: id 999 -> no encontrado
    console.log('\n3) Cambiar id 999 a "clasificado":');
    console.log(await cambiarEstado(999, 'clasificado'));
    await mostrarPaquetes('Estado actual:');

    // Caso 4: Argumentos inválidos
    console.log('\n4) Argumentos inválidos (id -5 / estado "entregado"):');
    try {
      await cambiarEstado(-5, 'entregado');
    } catch (err) {
      console.log('Error esperado:', err.message);
    }
  } finally {
    db.close();
  }
}
 
ejecutarPruebas();