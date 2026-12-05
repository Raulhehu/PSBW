# Practicando Node, Express y SQLite3

Colección de ejercicios independientes desarrollados con Node.js, Express 5 y SQLite3 (CommonJS) para practicar endpoints, validaciones, middleware, manejo de errores y persistencia local.

## Instalación y preparación

Desde la raíz de esta carpeta (`PSBW/PracticandoNodeExpress`):

1. Instalar dependencias:
   ```bash
   npm install
   ```
   *(Proyecto inicializado con `npm init -y` y `npm install express@5 sqlite3@5`).*

2. Preparar las bases de datos SQLite3 a partir de `material_apoyo`:
   ```bash
   node material_apoyo/preparar.cjs 05 ejercicio05/muestras.sqlite
   node material_apoyo/preparar.cjs 06 ejercicio06/observaciones.sqlite
   node material_apoyo/preparar.cjs 07 ejercicio07/paquetes.sqlite
   node material_apoyo/preparar.cjs 09 ejercicio09/registros.sqlite
   ```
   *(El preparador no sobrescribe archivos existentes; para reiniciar una base desde cero, elimina o mueve el archivo `.sqlite` correspondiente antes de repetir el comando).*

---

## Ejercicios

### Ejercicio 1 — Conversión de duraciones por lote
* **Archivo:** `ejercicio01/server.js`
* **Comando de ejecución:** `node ejercicio01/server.js`
* **Puerto:** `3001` (`POST http://localhost:3001/api/duraciones`)
* **Qué recibe y qué devuelve:** Recibe un JSON `{"segundos": [...]}` con enteros seguros mayores o iguales a cero. Devuelve `200` con `{"resultados": [...]}` conservando el orden (`segundosOriginales`, `horas`, `minutos`, `segundos`) o `400` rechazando el lote completo si falta el arreglo, está vacío o hay elementos inválidos (reportando `indice`, `valor` y `motivo`).
* **Validaciones aplicadas:** Arreglo no vacío; cada elemento debe ser `number`, finito, entero seguro y `>= 0` (no acepta cadenas ni decimales).
* **Evidencias de pruebas:** `evidencias/ej01_ok.json`, `evidencias/ej01_error.json`, `evidencias/ej01_invalido.json`.

| Entrada | Resultado esperado | Resultado obtenido | Evidencia |
| :--- | :--- | :--- | :--- |
| Lote válido (enteros `>= 0`) | `200` con conversiones en orden | `200 OK` correcto | `evidencias/ej01_ok.json` |
| `{"segundos":[]}` (o sin cuerpo) | `400` con error general | `400 Bad Request` | `evidencias/ej01_error.json` |
| `{"segundos":[60,-1,"90",2.5]}` | `400` con errores en índices `1`, `2` y `3` sin conversiones parciales | `400 Bad Request` con los 3 índices | `evidencias/ej01_invalido.json` |

* **Dificultad y solución:** Al probar en Postman inicialmente me devolvió `400` porque el cuerpo no estaba configurado en `Body > raw > JSON`. Al cambiar el formato a JSON y enviar el arreglo válido respondió `200`.
* **Uso de IA:** Sí. Solicité ayuda para estructurar las validaciones de enteros seguros y el recorrido que acumula todos los índices inválidos antes de responder. Incorporé el ciclo de validación con `Number.isSafeInteger` y `Number.isInteger`, que verifica todos los elementos primero y solo convierte si el arreglo `errores` queda vacío.

---

### Ejercicio 2 — Estadísticas con filtros
* **Archivo:** `ejercicio02/server.js`
* **Comando de ejecución:** `node ejercicio02/server.js`
* **Puerto:** `3002` (`POST http://localhost:3002/api/estadisticas`)
* **Qué recibe y qué devuelve:** Recibe `{"mediciones":[...], "minimo":..., "maximo":...}`. Devuelve `200` con `{cantidad, promedio, minimo, maximo}` sobre los valores dentro del rango inclusivo (promedio redondeado a 2 decimales en tipo numérico). Si no hay coincidencias devuelve `cantidad: 0` y el resto en `null`. Ante datos inválidos o límites invertidos responde `400`.
* **Validaciones aplicadas:** `mediciones` debe ser arreglo no vacío de números finitos; `minimo` y `maximo` son opcionales, numéricos finitos y `minimo <= maximo`. No se modifica el arreglo original.
* **Evidencias de pruebas:** `evidencias/ej02_ok.json`, `evidencias/ej02_null.json`, `evidencias/ej02_error.json`.

| Entrada | Resultado esperado | Resultado obtenido | Evidencia |
| :--- | :--- | :--- | :--- |
| `{"mediciones":[12,18,23,30],"minimo":15,"maximo":25}` | `200` (`cantidad:2, promedio:20.5, minimo:18, maximo:23`) | `200 OK` exacto | `evidencias/ej02_ok.json` |
| `{"mediciones":[10,20],"minimo":30,"maximo":40}` | `200` (`cantidad:0` y valores `null`) | `200 OK` sin dividir entre cero | `evidencias/ej02_null.json` |
| Límites invertidos / dato no numérico | `400` error de validación | `400 Bad Request` | `evidencias/ej02_error.json` |

* **Dificultad y solución:** Cuidar que al redondear el promedio con `toFixed(2)` no se devolviera como texto; se resolvió convirtiéndolo de nuevo con `Number(...)`.
* **Uso de IA:** Sí. Consulté cómo validar límites opcionales sin confundir `0` con `undefined` y cómo evitar la división entre cero. Incorporé las banderas `tieneMinimo`/`tieneMaximo` y la salida anticipada cuando `filtradas.length === 0`.

---

### Ejercicio 3 — Validaciones mediante middleware
* **Archivo:** `ejercicio03/server.js`
* **Comando de ejecución:** `node ejercicio03/server.js`
* **Puerto:** `3003` (`POST http://localhost:3003/api/coordenadas`)
* **Qué recibe y qué devuelve:** Recibe `{"latitud":..., "longitud":...}`. El middleware `validarCoordenadas` valida antes de pasar a la ruta; si todo es válido llama `next()` y la ruta responde `200` con `{"valida":true,"coordenadas":{...}}`. Si hay fallos responde `400` con el arreglo `errores` indicando `campo` y `motivo`.
* **Validaciones aplicadas:** Ambas propiedades son obligatorias, de tipo `number` finito, con `latitud` en `[-90, 90]` y `longitud` en `[-180, 180]`, acumulando ambos errores si fallan a la vez.
* **Evidencias de pruebas:** `evidencias/ej03_ok.json`, `evidencias/ej03_error.json`.

| Entrada | Resultado esperado | Resultado obtenido | Evidencia |
| :--- | :--- | :--- | :--- |
| Coordenadas válidas / extremos permitidos | `200` `valida: true` | `200 OK` | `evidencias/ej03_ok.json` |
| `{"latitud":120,"longitud":"-50"}` | `400` con 2 errores simultáneos | `400 Bad Request` con ambos campos | `evidencias/ej03_error.json` |

* **Dificultad y solución:** Evitar que la validación se detuviera en el primer error; se resolvió acumulando los fallos de `latitud` y `longitud` en un arreglo `errores` y revisando su longitud al final del middleware.
* **Uso de IA:** Sí. Pedí apoyo para estructurar el middleware `validarCoordenadas` en Express 5 y asegurar que acumulara ambos errores antes de responder o llamar a `next()`.

---

### Ejercicio 4 — Router y manejo centralizado de errores
* **Archivos:** `ejercicio04/operaciones.router.js` y `ejercicio04/server.js`
* **Comando de ejecución:** `node ejercicio04/server.js`
* **Puerto:** `3004` (`GET /api/operaciones/division?a=...&b=...` y `GET /api/operaciones/raiz?valor=...`)
* **Qué recibe y qué devuelve:** Recibe parámetros numéricos por query string y devuelve `200` con `{"resultado": ...}`. Responde `400` por parámetros ausentes/vacíos/repetidos/no numéricos, `422` por división entre cero o raíz negativa, `404` en JSON para rutas inexistentes y `500` genérico para errores inesperados.
* **Validaciones aplicadas:** Conversión y validación estricta de `req.query` (`leerNumeroQuery`) y propagación con `next(err)` al middleware central de 4 parámetros.
* **Evidencias de pruebas:** `evidencias/ej04_1_ok.json`, `evidencias/ej04_2_ok.json`, `evidencias/ej04_3_error.json`, `evidencias/ej04_3_error422.json`, `evidencias/ej04_4_error422.json`, `evidencias/ej04_4_error404.json`.

| Petición | Resultado esperado | Resultado obtenido | Evidencia |
| :--- | :--- | :--- | :--- |
| `GET /api/operaciones/division?a=12&b=3` | `200` `{"resultado":4}` | `200 OK` | `evidencias/ej04_1_ok.json` |
| `GET /api/operaciones/raiz?valor=81` | `200` `{"resultado":9}` | `200 OK` | `evidencias/ej04_2_ok.json` |
| `GET /api/operaciones/division?a=12` | `400` parámetro faltante | `400 Bad Request` | `evidencias/ej04_3_error.json` |
| `GET /api/operaciones/division?a=12&b=0` | `422` división entre cero | `422 Unprocessable Entity` | `evidencias/ej04_3_error422.json` |
| `GET /api/operaciones/raiz?valor=-9` | `422` raíz de negativo | `422 Unprocessable Entity` | `evidencias/ej04_4_error422.json` |
| `GET /api/operaciones/no-existe` | `404` JSON | `404 Not Found` | `evidencias/ej04_4_error404.json` |

* **Dificultad y solución:** Separar el `express.Router()` en otro archivo y centralizar los errores sin repetir `res.status(...).json(...)` en cada ruta; se resolvió creando una función `crearError(status, message)` y pasándola a `next(err)`.
* **Uso de IA:** Sí. Consulté cómo separar las rutas con `express.Router()` y cómo escribir el middleware de errores de 4 parámetros `(err, req, res, next)` para diferenciar `400`, `422` y `500`.

---

### Ejercicio 5 — Inserción múltiple con transacción (SQLite3)
* **Archivo:** `ejercicio05/demo.js`
* **Base SQLite3:** `ejercicio05/muestras.sqlite`
* **Comando de ejecución:** `node ejercicio05/demo.js`
* **Qué recibe y qué devuelve:** `insertarLote(muestras)` recibe un arreglo de objetos `{codigo, masa_gramos}` y devuelve la cantidad insertada tras confirmar con `COMMIT`, o rechaza la promesa tras ejecutar `ROLLBACK` si falla cualquier `INSERT`.
* **Validaciones aplicadas:** Arreglo no vacío, `codigo` texto no vacío tras `trim()`, `masa_gramos` número finito positivo. Consultas `INSERT` parametrizadas.
* **Evidencias de pruebas:** Salida de terminal al ejecutar `node ejercicio05/demo.js` mostrando las filas antes y después de cada lote:
  * Lote válido (`M011`, `M012`): se insertaron ambas filas.
  * Lote con código duplicado (`M010`, `M001`): falló por restricción `UNIQUE` en `M001`, se ejecutó `ROLLBACK` y `M010` no quedó guardada.
  * Masa negativa (`-2.5`): rechazada en validación sin modificar la tabla.
* **Dificultad y solución:** Manejar los callbacks de `sqlite3` en orden secuencial dentro de la transacción; se resolvió envolviendo `db.run` y `db.all` en Promesas para usar `async/await` con `try/catch`.
* **Uso de IA:** Sí. Solicité un ejemplo de cómo envolver `db.run` en promesas y ejecutar `BEGIN TRANSACTION`, `COMMIT` y `ROLLBACK` en `sqlite3`, incorporando esa estructura en `insertarLote`.

---

### Ejercicio 6 — Consultas con filtros y paginación (SQLite3)
* **Archivo:** `ejercicio06/demo.js`
* **Base SQLite3:** `ejercicio06/observaciones.sqlite`
* **Comando de ejecución:** `node ejercicio06/demo.js`
* **Qué recibe y qué devuelve:** `buscarObservaciones({categoria, texto, pagina, limite})` devuelve `{total, pagina, limite, datos}` ordenados por `id ASC` con `LIMIT` y `OFFSET`.
* **Validaciones aplicadas:** `pagina` entero `>= 1` (defecto `1`), `limite` entero entre `1` y `20` (defecto `5`); filtros opcionales parametrizados combinados con `AND` (`categoria = ?` y `descripcion LIKE ?`).
* **Evidencias de pruebas:** Salida de terminal al ejecutar `node ejercicio06/demo.js`:
  * `categoria="flora", texto="hojas", pagina=2, limite=2` → `total: 5`, ids `6` y `10`.
  * Página fuera de rango (`pagina=5`) → `total: 5`, `datos: []`.
  * Sin coincidencias (`categoria="clima"`) → `total: 0`, `datos: []`.
  * Paginación inválida (`pagina=0, limite=25`) → error de validación sin consultar.
* **Dificultad y solución:** Obtener el `total` real de coincidencias independientemente de la página solicitada; se resolvió ejecutando primero un `SELECT COUNT(*) AS total` con el mismo `WHERE` y parámetros antes de aplicar `LIMIT` y `OFFSET`.
* **Uso de IA:** Sí. Consulté cómo construir dinámicamente las condiciones del `WHERE` con parámetros seguros `?` y cómo calcular `offset = (pagina - 1) * limite`.

---

### Ejercicio 7 — Actualizaciones condicionadas (SQLite3)
* **Archivo:** `ejercicio07/demo.js`
* **Base SQLite3:** `ejercicio07/paquetes.sqlite`
* **Comando de ejecución:** `node ejercicio07/demo.js`
* **Qué recibe y qué devuelve:** `cambiarEstado(id, nuevoEstado)` solo permite `recibido -> clasificado` y `clasificado -> despachado`, devolviendo el resultado distinguido: `actualizado`, `no_encontrado` o `transicion_invalida`.
* **Validaciones aplicadas:** `id` entero positivo y estado dentro de `['recibido', 'clasificado', 'despachado']`. El `UPDATE` condiciona el estado anterior esperado en el `WHERE` y revisa `this.changes`.
* **Evidencias de pruebas:** Salida de terminal al ejecutar `node ejercicio07/demo.js` consultando la tabla tras cada operación:
  * `id 1` (`recibido` → `clasificado`): `actualizado`.
  * `id 2` (`clasificado` → `recibido`): `transicion_invalida`, conservó `clasificado`.
  * `id 999`: `no_encontrado`.
  * Argumentos inválidos (`-5`, `'entregado'`): error reportado.
* **Dificultad y solución:** Distinguir cuándo `this.changes === 0` se debía a un `id` inexistente o a una transición no permitida; se resolvió consultando el registro con `SELECT` únicamente si el `UPDATE` no afectó filas.
* **Uso de IA:** Sí. Consulté cómo leer `this.changes` en `db.run` usando función tradicional (`function (err)`) en lugar de función flecha para no perder el contexto de `this`.

---

### Ejercicio 8 — Relaciones y consultas agregadas (SQLite3)
* **Archivo:** `ejercicio08/demo.js`
* **Base SQLite3:** `ejercicio08/astronomia.sqlite` (datos leídos de `material_apoyo/ejercicio08/datos.json`)
* **Comando de ejecución:** `node ejercicio08/demo.js`
* **Qué recibe y qué devuelve:** Crea las tablas `constelaciones` y `estrellas`, activa y verifica `PRAGMA foreign_keys = ON`, inserta los datos sin duplicarlos y ejecuta `resumenConstelaciones()` devolviendo `{id, nombre, cantidad_estrellas, promedio_brillo}` ordenado por `id`.
* **Validaciones aplicadas:** `CHECK` en nombres no vacíos y `brillo_registrado >= 0`, clave foránea `constelacion_id -> constelaciones(id)` y `INSERT OR IGNORE` para poder re-ejecutar el script sin duplicar filas.
* **Evidencias de pruebas:** Salida de terminal al ejecutar `node ejercicio08/demo.js`:
  * Resumen inicial y tras segunda ejecución (sin cambios): `Orion` (2 estrellas, promedio `5`), `Lira` (1 estrella, promedio `8`), `Cisne` (0 estrellas, promedio `null`).
  * Inserción con `constelacion_id = 999`: error de `FOREIGN KEY constraint failed` capturado y verificado que no se guardó ninguna fila.
* **Dificultad y solución:** Incluir a `Cisne` aunque no tenga estrellas y evitar duplicados al correr el script dos veces; se resolvió usando `LEFT JOIN` con `COUNT(e.id)` / `AVG(e.brillo_registrado)` e `INSERT OR IGNORE`.
* **Uso de IA:** Sí. Pedí orientación sobre la consulta SQL con `LEFT JOIN` y `GROUP BY` para conservar grupos vacíos con conteo `0` y promedio `null`, así como la verificación de `PRAGMA foreign_keys`.

---

### Ejercicio 9 — API con filtros combinados y SQLite3
* **Archivos:** `ejercicio09/registros.db.js` (consultas SQL) y `ejercicio09/server.js` (ruta Express)
* **Base SQLite3:** `ejercicio09/registros.sqlite`
* **Comando de ejecución:** `node ejercicio09/server.js`
* **Puerto:** `3009` (`GET http://localhost:3009/api/registros`)
* **Qué recibe y qué devuelve:** Acepta query params opcionales `estacion`, `minimo`, `maximo`, `pagina` y `limite`. Devuelve `200` con `{total, pagina, limite, datos}` ordenados por `id ASC`, `400` ante parámetros inválidos o límites invertidos, y `500` con mensaje genérico ante errores de SQLite3 sin exponer SQL ni rutas internas.
* **Validaciones aplicadas:** Estación comparada con `LOWER(estacion) = LOWER(?)`; `minimo`/`maximo` finitos inclusivos con `minimo <= maximo`; `pagina >= 1` y `limite` entre `1` y `20`, rechazando valores vacíos o repetidos.
* **Evidencias de pruebas:** `evidencias/ej09_1_ok.json`, `evidencias/ej09_2_ok.json`, `evidencias/ej09_3_ok.json`, `evidencias/ej09_4_error.json`, `evidencias/ej09_5_error.json`, `evidencias/ej09_6_error500.json`.

| Petición | Resultado esperado | Resultado obtenido | Evidencia |
| :--- | :--- | :--- | :--- |
| `?estacion=Norte&minimo=12&maximo=20&pagina=1&limite=2` | `200`, `total: 3`, ids `1` y `4` | `200 OK` exacto | `evidencias/ej09_1_ok.json` |
| `?estacion=Norte&minimo=12&maximo=20&pagina=2&limite=2` | `200`, `total: 3`, id `7` | `200 OK` exacto | `evidencias/ej09_2_ok.json` |
| `?estacion=Oeste` | `200`, `total: 0`, `datos: []` | `200 OK` | `evidencias/ej09_3_ok.json` |
| `?minimo=25&maximo=10` | `400` límites invertidos | `400 Bad Request` | `evidencias/ej09_4_error.json` |
| `?pagina=0&limite=50` | `400` paginación inválida | `400 Bad Request` | `evidencias/ej09_5_error.json` |
| Error controlado en consulta SQL | `500` mensaje genérico sin exponer SQL | `500 Internal Server Error` | `evidencias/ej09_6_error500.json` |

* **Dificultad y solución:** Mantener la consulta SQL separada del manejador HTTP y validar correctamente que los parámetros de `req.query` no llegaran repetidos como arreglo; se resolvió separando `registros.db.js` y usando funciones auxiliares de validación en `server.js`.
* **Uso de IA:** Sí. Consulté cómo separar el módulo de acceso a SQLite del archivo del servidor Express y cómo validar query params repetidos o vacíos antes de convertirlos a número.

---

### Ejercicio 10 — Corrección de una API defectuosa *(avance parcial)*
* **Archivos en carpeta:** `ejercicio10/schema.sql`, `ejercicio10/init.cjs`, `ejercicio10/app_defectuosa.cjs` (original sin cambios) y `ejercicio10/app.cjs`.
* **Base SQLite3:** `ejercicio10/etiquetas.sqlite` (preparada con `node ejercicio10/init.cjs`).
* **Estado actual:** Se preparó la base de datos y la versión corregida en `app.cjs` (parametrización en `GET`, respuesta única dentro del callback en `POST` con manejo de `409`, revisión de `this.changes` en `PATCH`/`DELETE` para `404`/`204` y validaciones de `id`/`nombre`), pero por falta de tiempo quedaron pendientes las pruebas completas en Postman.
* **Dificultad:** En Windows CMD intenté copiar los archivos con `Copy-Item` (que es de PowerShell) y luego sobreescribí accidentalmente `app_defectuosa.cjs`; lo corregí renombrándolo a `app.cjs` y restaurando el archivo original desde `material_apoyo`.
* **Uso de IA:** Sí. Consulté la identificación de las 4 fallas del código defectuoso y el manejo de errores en callbacks de `sqlite3` para evitar que el servidor se detuviera.