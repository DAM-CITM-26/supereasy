import useProductos from './useProductos.js'

export default function useProducto(id) {
  const {
    productos,
    cargando,
    error,
    reintentar,
    datosLocales,
    cargarDatosLocales
  } = useProductos()

  const producto = productos.find(p => String(p.id) === id) || null

  return {
    producto,
    cargando,
    error,
    reintentar,
    datosLocales,
    cargarDatosLocales
  }
}