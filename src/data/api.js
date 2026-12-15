import { adaptarPrecios } from "../utils/adaptarDatos"
import productosLocales from "./productosLocales.json"

const DIRECCION =
  "https://prices.openfoodfacts.org/api/v1/prices?currency=EUR&location__osm_address_country_code=ES&size=100"

let productosPromise = null
let usarLocales = false

// Activa los datos locales y reinicia la petición almacenada
export function usarDatosLocales() {
  usarLocales = true
  productosPromise = null
}

// Permite saber si estamos utilizando datos locales
export function estaUsandoDatosLocales() {
  return usarLocales
}

async function cargarProductos() {
  // Si se han activado los datos locales, no hacemos ninguna petición
  if (usarLocales) {
    return productosLocales
  }

  const respuesta = await fetch(DIRECCION, {
    signal: AbortSignal.timeout(10000),
  })

  if (!respuesta.ok) {
    throw new Error(`La API respondió ${respuesta.status}`)
  }

  const datos = await respuesta.json()

  const paginasRestantes = []

  for (let pagina = 2; pagina <= datos.pages; pagina++) {
    paginasRestantes.push(
      fetch(`${DIRECCION}&page=${pagina}`, {
        signal: AbortSignal.timeout(10000),
      })
    )
  }

  const respuestas = await Promise.all(paginasRestantes)

  const datosPaginas = await Promise.all(
    respuestas.map(async (respuesta) => {
      if (!respuesta.ok) {
        throw new Error(`La API respondió ${respuesta.status}`)
      }

      return respuesta.json()
    })
  )

  const registros = [...datos.items]

  datosPaginas.forEach((pagina) => {
    registros.push(...pagina.items)
  })

  const productos = adaptarPrecios(registros)

  return productos
}

export function pedirProductos() {
  if (!productosPromise) {
    productosPromise = cargarProductos().catch((error) => {
      productosPromise = null
      throw error
    })
  }

  return productosPromise
}