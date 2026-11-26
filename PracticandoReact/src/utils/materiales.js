// 1. Función declarada con function: devuelve texto con nombre y ubicación
export function describirUbicacionMaterial(material) {
  return `${material.nombre} — Ubicación: ${material.ubicacion}`;
}

// 2. Funcion flecha con retorno implicito: indica si el material esta disponible
export const estaDisponible = (material) => !material.reservado;

// 3. Funcion flecha con bloque y return expiícito: normaliza un texto
export const normalizarTexto = (texto) => {
  const limpio = String(texto).trim().toLowerCase();
  return limpio;
};