function FiltrosMateriales({
  busqueda,
  setBusqueda,
  categoria,
  setCategoria,
  soloDisponibles,
  setSoloDisponibles,
  categorias,
  onLimpiar
}) {
  return (
    <div className="caja">
      <h2>Buscar y filtrar</h2>
      <input
        type="text"
        placeholder="Buscar por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
        <option value="Todas">Todas</option>
        {categorias.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <label>
        <input
          type="checkbox"
          checked={soloDisponibles}
          onChange={(e) => setSoloDisponibles(e.target.checked)}
        />
        Solo disponibles
      </label>

      <button type="button" onClick={onLimpiar}>
        Limpiar filtros
      </button>
    </div>
  );
}

export default FiltrosMateriales;