function Encabezado({ onRestablecer }) {
  return (
    <header className="encabezado">
      <div>
        <h2>Segunda Vida: banco de materiales para maquetas</h2>
        <p>Materiales reutilizables del taller</p>
      </div>
      <button type="button" onClick={onRestablecer}>
        Restablecer datos iniciales
      </button>
    </header>
  );
}

export default Encabezado;