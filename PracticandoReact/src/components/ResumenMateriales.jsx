import { estaDisponible } from "../utils/materiales";

function ResumenMateriales({ materiales, totalFiltrados }) {
  const total = materiales.length;
  const disponibles = materiales.filter((m) => estaDisponible(m)).length;
  const reservados = total - disponibles;

  return (
    <div className="caja">
      <p>
        Registrados: <strong>{total}</strong> |{" "}
        Disponibles: <strong>{disponibles}</strong> |{" "}
        Reservados: <strong>{reservados}</strong> |{" "}
        Mostrados: <strong>{totalFiltrados}</strong>
      </p>

      <p>
        {disponibles > 0
          ? "Hay materiales disponibles para reutilizar."
          : "No hay materiales disponibles en este momento."}
      </p>

      {disponibles === 0 && (
        <p className="aviso">Aviso: Todos los materiales están reservados.</p>
      )}
    </div>
  );
}

export default ResumenMateriales;