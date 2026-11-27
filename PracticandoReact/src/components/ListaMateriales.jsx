import TarjetaMaterial from "./TarjetaMaterial";

function ListaMateriales({ materiales, onVerDetalle, onCambiarReserva }) {
  return (
    <div className="caja">
      <h2>Lista de materiales</h2>
      {materiales.length === 0 ? (
        <p>No hay materiales que coincidan con los filtros.</p>
      ) : (
        <div className="grid">
          {materiales.map((material) => (
            <TarjetaMaterial
              key={material.id}
              material={material}
              onVerDetalle={onVerDetalle}
              onCambiarReserva={onCambiarReserva}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ListaMateriales;