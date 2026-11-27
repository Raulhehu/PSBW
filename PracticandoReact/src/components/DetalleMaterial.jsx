import { estaDisponible } from "../utils/materiales";

function DetalleMaterial({ idSeleccionado, material, onCerrar, onCambiarReserva }) {
  if (!idSeleccionado) {
    return (
      <div className="caja">
        <h2>Detalle</h2>
        <p>Selecciona un material para consultar sus datos</p>
      </div>
    );
  }

  if (!material) {
    return (
      <div className="caja">
        <h2>Detalle</h2>
        <p>El material seleccionado ya no existe en la lista.</p>
        <button type="button" onClick={onCerrar}>
          Cerrar
        </button>
      </div>
    );
  }

  return (
    <div className="caja">
      <h2>Detalle</h2>
      <p><strong>ID:</strong> {material.id}</p>
      <p><strong>Nombre:</strong> {material.nombre}</p>
      <p><strong>Descripción:</strong> {material.descripcion}</p>
      <p><strong>Categoría:</strong> {material.categoria}</p>
      <p><strong>Ubicación:</strong> {material.ubicacion}</p>
      <p><strong>Estado:</strong> {estaDisponible(material) ? "Disponible" : "Reservado"}</p>

      <button type="button" onClick={() => onCambiarReserva(material.id)}>
        {estaDisponible(material) ? "Reservar" : "Liberar"}
      </button>
      <button type="button" onClick={onCerrar}>
        Cerrar
      </button>
    </div>
  );
}

export default DetalleMaterial;