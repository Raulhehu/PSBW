import { useState, useEffect } from "react";
import { MATERIALES_INICIALES } from "./data/materiales";
import { estaDisponible, normalizarTexto } from "./utils/materiales";
import Encabezado from "./components/Encabezado";
import ResumenMateriales from "./components/ResumenMateriales";
import FormularioMaterial from "./components/FormularioMaterial";
import FiltrosMateriales from "./components/FiltrosMateriales";
import ListaMateriales from "./components/ListaMateriales";
import DetalleMaterial from "./components/DetalleMaterial";
import "./App.css";

const CLAVE_STORAGE = "segunda_vida_materiales";

function App() {
  const [materiales, setMateriales] = useState(() => {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    return guardado ? JSON.parse(guardado) : MATERIALES_INICIALES;
  });

  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [idSeleccionado, setIdSeleccionado] = useState(null);

  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(materiales));
  }, [materiales]);

  const agregarMaterial = (nuevo) => {
    setMateriales([nuevo, ...materiales]);
  };

  const cambiarReserva = (id) => {
    const actualizados = materiales.map((item) =>
      item.id === id ? { ...item, reservado: !item.reservado } : item
    );
    setMateriales(actualizados);
  };

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoria("Todas");
    setSoloDisponibles(false);
  };

  const restablecerIniciales = () => {
    setMateriales(MATERIALES_INICIALES);
    setIdSeleccionado(null);
    limpiarFiltros();
  };

  const categorias = [...new Set(materiales.map((item) => item.categoria))];
  const textoFiltro = normalizarTexto(busqueda);

  const materialesFiltrados = materiales.filter((item) => {
    const pasaTexto =
      textoFiltro === "" || normalizarTexto(item.nombre).includes(textoFiltro);
    const pasaCategoria = categoria === "Todas" || item.categoria === categoria;
    const pasaDisponible = !soloDisponibles || estaDisponible(item);

    return pasaTexto && pasaCategoria && pasaDisponible;
  });

  const materialDetalle = materiales.find((item) => item.id === idSeleccionado);

  return (
    <div className="app">
      <Encabezado onRestablecer={restablecerIniciales} />

      <ResumenMateriales
        materiales={materiales}
        totalFiltrados={materialesFiltrados.length}
      />

      <FormularioMaterial materiales={materiales} onAgregar={agregarMaterial} />

      <FiltrosMateriales
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        categoria={categoria}
        setCategoria={setCategoria}
        soloDisponibles={soloDisponibles}
        setSoloDisponibles={setSoloDisponibles}
        categorias={categorias}
        onLimpiar={limpiarFiltros}
      />

      <div className="columnas">
        <ListaMateriales
          materiales={materialesFiltrados}
          onVerDetalle={setIdSeleccionado}
          onCambiarReserva={cambiarReserva}
        />

        <DetalleMaterial
          idSeleccionado={idSeleccionado}
          material={materialDetalle}
          onCerrar={() => setIdSeleccionado(null)}
          onCambiarReserva={cambiarReserva}
        />
      </div>
    </div>
  );
}

export default App;