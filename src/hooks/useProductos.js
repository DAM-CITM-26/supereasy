import { useState, useEffect } from 'react'
import {
  pedirProductos,
  usarDatosLocales,
  estaUsandoDatosLocales,
} from '../data/api.js'

export default function useProductos() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [intento, setIntento] = useState(0)
  const [datosLocales, setDatosLocales] = useState(estaUsandoDatosLocales())

  useEffect(() => {
    let cancelada = false

    async function cargar() {
      setCargando(true)
      setError(null)

      try {
        const datos = await pedirProductos()

        if (!cancelada) {
          setProductos(datos)
          setDatosLocales(estaUsandoDatosLocales())
        }
      } catch (error) {
        if (!cancelada) {
          setError(error.message)
        }
      } finally {
        if (!cancelada) {
          setCargando(false)
        }
      }
    }

    cargar()

    return () => {
      cancelada = true
    }
  }, [intento])

  function reintentar() {
    setIntento((prev) => prev + 1)
  }

  function cargarDatosLocales() {
    usarDatosLocales()
    reintentar()
  }

  return {
    productos,
    cargando,
    error,
    reintentar,
    datosLocales,
    cargarDatosLocales,
  }
}