import { describirUbicacionMaterial, estaDisponible } from "../utils/materiales";

function TarjetaMaterial({ material, onVerDetalle, onCambiarReserva }) {
  const disponible = estaDisponible(material);

  return (
    <div className="tarjeta">
      <h3>{material.nombre}</h3>
      <p>{describirUbicacionMaterial(material)}</p>
      <p>Categoría: {material.categoria}</p>
      <p>Estado: {disponible ? "Disponible" : "Reservado"}</p>

      <button type="button" onClick={() => onVerDetalle(material.id)}>
        Ver detalle
      </button>
      <button type="button" onClick={() => onCambiarReserva(material.id)}>
        {disponible ? "Reservar" : "Liberar"}
      </button>
    </div>
  );
}

export default TarjetaMaterial;