# Mi reporte sobre la configuracion del entorno

Al principio no tenía ni idea de cómo ordenar bien todo esto en mi computadora. Solo había subido cosas sueltas a GitHub a mano en mi repositorio PSBW y me daba algo de flojera andar copiando y pegando archivos de un lado a otro. Decidí que quería trabajar de forma más limpia desde la terminal y dentro de VSCodium, creando la carpeta PracticandoReact dentro de PSBW para tener ahí mi proyecto bien organizado y separado por datos, utilidades y componentes.

Para lograrlo, primero tuve que instalar Git en Windows y configurar mi usuario y la llave SSH en GitHub. Después me topé con que al intentar crear el proyecto con Vite no me reconocía npm porque faltaba instalar Node.js (formateé mi laptop hace un mes aprox.) y cuando ya lo tenía instalado, PowerShell me bloqueó la ejecución de scripts por su política de seguridad. Tuve que abrir PowerShell como administrador, ajustar la directiva de ejecución y volver a probar hasta que node -v y npm -v respondieron sin problemas.

Una vez que todo corrió bien, creé la carpeta PracticandoReact con Vite dentro de PSBW, elegí Oxlint, dejé de lado Vite DevTools, instalé las dependencias y levanté el servidor local para ir viendo los cambios en el navegador. También creé la estructura de carpetas y archivos base (src/components, src/data/materiales.js, src/utils/materiales.js, etc.) y fui aprendiendo a usar git status, git add ., git commit y git push desde la terminal para subir los avances sin andar subiendo node_modules ni hacerlo todo a mano desde la web.

En todo este proceso me apoyé en videos de YouTube y un poco de IA para ir resolviendo dudas y destrabarme cuando algo fallaba. 


# Practicando React — Segunda Vida: banco de materiales para maquetas

## Instalación y ejecución

1. Entra a la carpeta del proyecto:
    cd PSBW/PracticandoReact

2. Instala las dependencias:
    npm install

3. Inicia el servidor de desarrollo con Vite:
    npm run dev


---

## Funcionalidades por ejercicio y archivos

## Funcionalidades por ejercicio y archivos

### Ejercicio 1 — Datos iniciales y funciones auxiliares

1. **¿Qué hace esta funcionalidad y en qué archivos está?** Define los seis materiales recuperados iniciales con categorías, ubicación y estado de reserva en `src/data/materiales.js`, y declara las tres funciones auxiliares (describir ubicación, comprobar disponibilidad y normalizar texto) en `src/utils/materiales.js`, usándose en los componentes y en `src/App.jsx` para evitar duplicar lógica.
2. **¿Qué conceptos utilizaste?** Arreglos, objetos, exportación e importación de módulos (`export` / `import`), función declarada con `function`, función flecha con retorno implícito y función flecha con bloque y `return` explícito.
3. **¿Qué datos recibe y qué resultado produce?** Recibe un objeto de material o una cadena de texto y devuelve una descripción con nombre y ubicación, un booleano de disponibilidad (`!material.reservado`) o el texto limpio en minúsculas.
4. **¿Qué dificultad encontraste y cómo la resolviste?** Costó un poco acomodar las tres formas de función y hubo detalles menores, más que nada errores de dedo al escribir nombres y rutas, que se fueron corrigiendo al probar el código.
5. **¿Utilizaste inteligencia artificial?** Sí. Le pedí a la IA un ejemplo breve para distinguir bien el retorno implícito y el `return` explícito en las funciones auxiliares; incorporé esa parte pequeña en `src/utils/materiales.js` y funciona tomando el dato o texto de entrada y regresando el valor ya formateado o evaluado.

### Ejercicio 2 — Interfaz dividida en componentes

1. **¿Qué hace esta funcionalidad y en qué archivos está?** Divide la interfaz en componentes (`Encabezado.jsx`, `FormularioMaterial.jsx`, `FiltrosMateriales.jsx`, `ListaMateriales.jsx`, `TarjetaMaterial.jsx`, `DetalleMaterial.jsx` y `ResumenMateriales.jsx`) coordinados desde `src/App.jsx` con estilos básicos en `src/App.css`.
2. **¿Qué conceptos utilizaste?** Componentes funcionales en React, `props`, desestructuración de `props`, `.map()`, `key` estable con `material.id` y estado en `src/App.jsx`.
3. **¿Qué datos recibe y qué resultado produce?** Cada componente recibe los datos o funciones manejadoras que necesita por `props` y produce su parte de la interfaz, mostrando en cada tarjeta nombre, categoría, ubicación y disponibilidad.
4. **¿Qué dificultad encontraste y cómo la resolviste?** Cuidar que los nombres de las `props` y las importaciones coincidieran entre archivos.
5. **¿Utilizaste inteligencia artificial?** Sí. Consulté a la IA cómo desestructurar las `props` directo en los parámetros del componente; apliqué ese detalle en los componentes y funciona recibiendo solo las propiedades o funciones necesarias sin alterar el objeto original.

### Ejercicio 3 — Formulario de registro y validaciones

1. **¿Qué hace esta funcionalidad y en qué archivos está?** Permite agregar materiales nuevos sin recargar la página desde `src/components/FormularioMaterial.jsx`, enviándolos al estado principal en `src/App.jsx`.
2. **¿Qué conceptos utilizaste?** Formularios controlados con `useState`, `onChange`, `onSubmit`, `e.preventDefault()`, `.trim()`, `.some()` y normalización de texto.
3. **¿Qué datos recibe y qué resultado produce?** Toma nombre, descripción, categoría y ubicación; valida que no estén vacíos ni formados solo por espacios y que no se repita la misma combinación normalizada de nombre y ubicación. Si pasa, agrega el material y limpia el formulario; si falla, conserva los datos y muestra un mensaje en pantalla.
4. **¿Qué dificultad encontraste y cómo la resolviste?** Validar bien los espacios en blanco y evitar duplicados sin importar mayúsculas o minúsculas llevó su tiempo.
5. **¿Utilizaste inteligencia artificial?** No, seguí un poco la linea de lo que vimos en clase.

### Ejercicio 4 — Búsqueda y filtros combinados

1. **¿Qué hace esta funcionalidad y en qué archivos está?** Filtra el catálogo en tiempo real desde `src/components/FiltrosMateriales.jsx` y `src/App.jsx` combinando búsqueda por nombre, categoría y disponibilidad, con botón para limpiar filtros.
2. **¿Qué conceptos utilizaste?** Estado para criterios de filtro, `.filter()`, `.includes()`, `new Set(...)` para categorías y renderizado condicional cuando no hay coincidencias.
3. **¿Qué datos recibe y qué resultado produce?** Recibe el texto de búsqueda, la categoría elegida, la casilla de solo disponibles y la lista de materiales, devolviendo un nuevo arreglo con los materiales que cumplen todos los criterios activos.
4. **¿Qué dificultad encontraste y cómo la resolviste?** Combinar los tres filtros al mismo tiempo y asegurar que al limpiar se reiniciaran todos los campos costó un poco, junto con fallas por falta de `}`, ajustándolo hasta que funcionaron en conjunto.
5. **¿Utilizaste inteligencia artificial?** Sí. Le pregunté a la IA cómo reiniciar todos los estados de filtro desde una pequeña función en `App.jsx`; incorporé esa función en el botón de limpiar y funciona devolviendo cada estado de filtro a su valor inicial para mostrar de nuevo la lista completa.

### Ejercicio 5 — Consulta de detalle

1. **¿Qué hace esta funcionalidad y en qué archivos está?** Muestra la información completa de un material al pulsar "Ver detalle" y permite cerrarlo, manejado en `src/App.jsx` y `src/components/DetalleMaterial.jsx`.
2. **¿Qué conceptos utilizaste?** Estado con el `id` seleccionado (`idSeleccionado`), `.find()` y renderizado condicional (`if` / ternario / `&&`).
3. **¿Qué datos recibe y qué resultado produce?** Toma el `id` seleccionado, busca el material correspondiente con `.find()` y muestra el mensaje inicial si no hay selección, los datos completos si existe, o un aviso si ya no corresponde a un material registrado, manteniéndose abierto aunque cambien los filtros.
4. **¿Qué dificultad encontraste y cómo la resolviste?** Manejar los distintos estados condicionales sin que se cerrara el panel al filtrar costó un poco y hubo detalles de dedo al enlazar el cierre, resolviéndolo guardando solo el `id` en el estado y evaluando el resultado de `.find()`.
5. **¿Utilizaste inteligencia artificial?** No, pero si Google y entre a un foro.

### Ejercicio 6 — Actualización del estado (reservar y liberar)

1. **¿Qué hace esta funcionalidad y en qué archivos está?** Cambia el estado de `reservado` entre disponible y reservado desde `src/components/TarjetaMaterial.jsx`, `src/components/DetalleMaterial.jsx` y `src/App.jsx`.
2. **¿Qué conceptos utilizaste?** Inmutabilidad, `.map()`, operador *spread* (`...`) y operador ternario.
3. **¿Qué datos recibe y qué resultado produce?** Recibe el `id` del material y genera un nuevo arreglo con un nuevo objeto para el elemento coincidente invirtiendo `reservado`, actualizando a la vez la tarjeta, el detalle y el resumen.
4. **¿Qué dificultad encontraste y cómo la resolviste?** No se me hizo complicado.
5. **¿Utilizaste inteligencia artificial?** No.

### Ejercicio 7 — Resumen y renderizado condicional

1. **¿Qué hace esta funcionalidad y en qué archivos está?** Calcula y muestra los totales de materiales registrados, disponibles, reservados y mostrados en `src/components/ResumenMateriales.jsx` a partir de lo calculado en `src/App.jsx`.
2. **¿Qué conceptos utilizaste?** Valores derivados desde el estado, `.filter()`, `.length`, operador ternario (`? :`) y cortocircuito con `&&`.
3. **¿Qué datos recibe y qué resultado produce?** Recibe los materiales y la cantidad filtrada, produciendo los cuatro contadores, un mensaje alternado con ternario y un aviso con `&&` cuando no quedan materiales disponibles.
4. **¿Qué dificultad encontraste y cómo la resolviste?** Costó un poco que todos los números cuadraran al filtrar, reservar o liberar.
5. **¿Utilizaste inteligencia artificial?** Sí. Le pedí a la IA un ejemplo corto para usar operador ternario y `&&` en `ResumenMateriales.jsx` ya que lo vimos poco en clase; agregué esas líneas condicionales y funcionan evaluando si hay materiales disponibles para cambiar el texto o mostrar el aviso cuando `disponibles === 0`.

### Ejercicio 8 — Persistencia con JSON, `useEffect` y restablecimiento

1. **¿Qué hace esta funcionalidad y en qué archivos está?** Guarda y recupera los materiales en `localStorage` y permite volver a los seis materiales iniciales desde `src/App.jsx` y `src/components/Encabezado.jsx`.
2. **¿Qué conceptos utilizaste?** `localStorage` (`getItem`, `setItem`), `JSON.stringify`, `JSON.parse`, inicialización perezosa de `useState` y `useEffect`.
3. **¿Qué datos recibe y qué resultado produce?** Lee los materiales guardados al arrancar (o usa `MATERIALES_INICIALES` si no hay nada guardado), sincroniza cada cambio en `materiales` con `localStorage`, y con "Restablecer datos iniciales" vuelve a los seis materiales disponibles limpiando filtros, selección y mensajes.
4. **¿Qué dificultad encontraste y cómo la resolviste?** Costó un poco entender el orden de carga inicial para no pisar lo guardado y me equivoqué al escribir la clave de `localStorage` (lo solucione la terminal del navegador).
5. **¿Utilizaste inteligencia artificial?** Sí. Le pedí a la IA cómo leer una clave de `localStorage` con `JSON.parse` al iniciar `useState` y guardarla con `JSON.stringify` en `useEffect`; puse esos dos bloques en `src/App.jsx` y funcionan cargando lo guardado al abrir la app y actualizando el almacenamiento cada vez que cambia `materiales`.

---

## Preguntas adicionales

* **Qué información llega mediante `props` y cuál se conserva en estado:** Por `props` llegan datos y funciones desde el componente padre hacia los hijos (como cada `material`, los totales, los valores de filtros y los callbacks para agregar, filtrar, ver detalle o cambiar reserva). En estado (`useState`) se conservan los datos que cambian con el tiempo: la lista de `materiales`, `busqueda`, `categoria`, `soloDisponibles`, `idSeleccionado` y los estados internos de cada formulario.
* **Por qué filtrar no debe eliminar materiales del arreglo original:** Porque el arreglo principal representa el inventario completo guardado y persistido; si se borraran elementos al filtrar, al borrar el texto o cambiar de filtro ya no existirían los demás materiales.
* **Por qué actualizar el estado requiere crear nuevos arreglos u objetos:** Porque mutar directamente un arreglo u objeto en memoria conserva la misma referencia y puede hacer que React no detecte el cambio ni vuelva a renderizar correctamente; crear un arreglo u objeto nuevo deja claro que el estado cambió.
* **Qué hace el `useEffect` de persistencia y de qué depende:** Convierte `materiales` a texto con `JSON.stringify` y lo guarda en `localStorage` cada vez que cambia, dependiendo del arreglo de dependencias `[materiales]`.
* **Por qué esta aplicación puede cambiar su interfaz sin recargar y por qué eso no significa que tenga un servidor propio:** Porque React actualiza el DOM en el navegador cuando cambia el estado y guarda los datos localmente en `localStorage`, sin depender de un servidor backend ni de una base de datos propia.


---

Y no, aunque este README parezca realizado por IA, no lo es. 
En mis practicas profecionales estoy a cargo de diferentes actividades pero principalmente estoy 100% a cargo del CRM exclusivo para el Director general de la empresa y para ello ocupo Metabase y ahi tambien utilizo mucho estilo Markdown y tambien un poco de uso de www.makeareadme.com/ .

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
