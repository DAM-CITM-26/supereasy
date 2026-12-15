import { useState, useEffect } from 'react'
import useProductos from './useProductos.js'
import { buscarProductos } from '../utils/logica.js'

export default function useBusquedaProductos() {
  const {
    productos,
    cargando,
    error,
    reintentar,
    datosLocales,
    cargarDatosLocales
  } = useProductos()

  const [texto, setTexto] = useState('')
  const [resultados, setResultados] = useState([])
  const [busquedaRealizada, setBusquedaRealizada] = useState(false)

  // Buscar productos con debounce
  useEffect(() => {
    if (texto.trim() === '') {
      setResultados([])
      setBusquedaRealizada(false)
      return
    }

    setBusquedaRealizada(false)

    const temporizador = setTimeout(() => {
      const encontrados = buscarProductos(productos, texto)
      setResultados(encontrados)
      setBusquedaRealizada(true)
    }, 300)

    return () => {
      clearTimeout(temporizador)
    }
  }, [texto, productos])

  return {
    texto,
    setTexto,
    resultados,
    cargando,
    error,
    busquedaRealizada,
    reintentar,
    datosLocales,
    cargarDatosLocales
  }
}
