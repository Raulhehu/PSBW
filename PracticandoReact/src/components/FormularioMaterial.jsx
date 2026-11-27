import { useState } from "react";
import { normalizarTexto } from "../utils/materiales";

function FormularioMaterial({ materiales, onAgregar }) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("Madera");
  const [ubicacion, setUbicacion] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const nombreLimpio = nombre.trim();
    const descripcionLimpia = descripcion.trim();
    const ubicacionLimpia = ubicacion.trim();

    if (!nombreLimpio || !descripcionLimpia || !ubicacionLimpia) {
      setMensaje("Completa todos los campos sin dejar solo espacios.");
      return;
    }

    const existeDuplicado = materiales.some(
      (item) =>
        normalizarTexto(item.nombre) === normalizarTexto(nombreLimpio) &&
        normalizarTexto(item.ubicacion) === normalizarTexto(ubicacionLimpia)
    );

    if (existeDuplicado) {
      setMensaje("Ya existe un material con ese nombre en esa ubicación.");
      return;
    }

    const nuevoMaterial = {
      id: "mat-" + Date.now(),
      nombre: nombreLimpio,
      descripcion: descripcionLimpia,
      categoria,
      ubicacion: ubicacionLimpia,
      reservado: false
    };

    onAgregar(nuevoMaterial);
    setNombre("");
    setDescripcion("");
    setUbicacion("");
    setMensaje("Material registrado.");
  };

  return (
    <div className="caja">
      <h2>Registrar material</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="text"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="Madera">Madera</option>
          <option value="Cartón y papel">Cartón y papel</option>
          <option value="Plásticos">Plásticos</option>
          <option value="Metales">Metales</option>
          <option value="Telas">Telas</option>
        </select>
        <input
          type="text"
          placeholder="Ubicación"
          value={ubicacion}
          onChange={(e) => setUbicacion(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}

export default FormularioMaterial;