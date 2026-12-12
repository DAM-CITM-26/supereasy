
import { createContext, useEffect, useState } from 'react'
import { cambiarCantidad as cambiarCantidadEnCesta } from '../utils/logica.js'

export const CestaContext = createContext(null)

const CLAVE_CESTA = 'supereasy-cesta'
const CLAVE_PRESUPUESTO = 'supereasy-presupuesto'

// Leer los datos guardados en localStorage
function leerLocalStorage(clave, valorInicial) {
  try {
    const guardado = localStorage.getItem(clave)

    return guardado === null
      ? valorInicial
      : JSON.parse(guardado)
  } catch {
    return valorInicial
  }
}

export function CestaProvider({ children }) {

  // Estado de los productos de la cesta
  const [cesta, setCesta] = useState(() => {
    const guardada = leerLocalStorage(CLAVE_CESTA, [])
    return Array.isArray(guardada) ? guardada : []
  })

  // Estado del presupuesto
  const [presupuesto, setPresupuesto] = useState(() => {
    const guardado = leerLocalStorage(CLAVE_PRESUPUESTO, null)

    return typeof guardado === 'number' && Number.isFinite(guardado) && guardado >= 0
      ? guardado
      : null
  })

  // Guardar la cesta cuando cambie
  useEffect(() => {
    localStorage.setItem(CLAVE_CESTA, JSON.stringify(cesta))
  }, [cesta])

  // Guardar el presupuesto cuando cambie
  useEffect(() => {
    localStorage.setItem(CLAVE_PRESUPUESTO, JSON.stringify(presupuesto))
  }, [presupuesto])

  // Actualizar la cantidad de un producto
  function actualizarCantidad(productoId, nuevaCantidad) {
    const cantidad = Number(nuevaCantidad)

    if (!Number.isFinite(cantidad)) return

    const cantidadFinal = Math.min(20, Math.max(0, Math.floor(cantidad)))

    setCesta((cestaActual) => {
      const linea = cestaActual.find(
        (producto) => producto.productoId === productoId
      )

      const cantidadActual = linea?.cantidad ?? 0
      const cambio = cantidadFinal - cantidadActual

      return cambiarCantidadEnCesta(
        cestaActual,
        productoId,
        cambio
      )
    })
  }

  // Vaciar todos los productos
  function vaciarCesta() {
    setCesta([])
  }

  return (
    <CestaContext.Provider
      value={{
        cesta,
        presupuesto,
        setPresupuesto,
        actualizarCantidad,
        vaciarCesta
      }}
    >
      {children}
    </CestaContext.Provider>
  )
}
