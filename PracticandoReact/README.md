# Mi reporte sobre la configuracion del entorno

Al principio no tenía ni idea de cómo ordenar bien todo esto en mi computadora. Solo había subido cosas sueltas a GitHub a mano en mi repositorio PSBW y me daba algo de flojera andar copiando y pegando archivos de un lado a otro. Decidí que quería trabajar de forma más limpia desde la terminal y dentro de VSCodium, creando la carpeta PracticandoReact dentro de PSBW para tener ahí mi proyecto bien organizado y separado por datos, utilidades y componentes.

Para lograrlo, primero tuve que instalar Git en Windows y configurar mi usuario y la llave SSH en GitHub. Después me topé con que al intentar crear el proyecto con Vite no me reconocía npm porque faltaba instalar Node.js (formateé mi laptop hace un mes aprox.) y cuando ya lo tenía instalado, PowerShell me bloqueó la ejecución de scripts por su política de seguridad. Tuve que abrir PowerShell como administrador, ajustar la directiva de ejecución y volver a probar hasta que node -v y npm -v respondieron sin problemas.

Una vez que todo corrió bien, creé la carpeta PracticandoReact con Vite dentro de PSBW, elegí Oxlint, dejé de lado Vite DevTools, instalé las dependencias y levanté el servidor local para ir viendo los cambios en el navegador. También creé la estructura de carpetas y archivos base (src/components, src/data/materiales.js, src/utils/materiales.js, etc.) y fui aprendiendo a usar git status, git add ., git commit y git push desde la terminal para subir los avances sin andar subiendo node_modules ni hacerlo todo a mano desde la web.

En todo este proceso me apoyé en videos de YouTube y un poco de IA para ir resolviendo dudas y destrabarme cuando algo fallaba. 






# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
