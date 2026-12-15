import { useState } from 'react'
import Chips from '../components/Chips.jsx'
import ListaProductos from '../components/ListaProductos.jsx'
import SelectorOrden from '../components/SelectorOrden.jsx'
import { filtrarProductos, ordenarProductos } from '../utils/logica.js'
import useProductos from '../hooks/useProductos.js'
import bannerInicio from '../assets/img.svg'

const PRECIOS_MAXIMOS = ['Cualquiera', '0.5 €', '1 €', '2 €', '5 €']

export default function Inicio() {
  const [orden, setOrden] = useState('barato')
  const [supermercado, setSupermercado] = useState('Todos')
  const [maximo, setMaximo] = useState('Cualquiera')

  const {
    productos: productosAPI,
    cargando,
    error,
    reintentar,
    datosLocales,
    cargarDatosLocales
  } = useProductos()

  const supermercadosAPI = [
    ...new Set(productosAPI.flatMap(producto => Object.keys(producto.precios)))
  ]

  const filtrados = filtrarProductos(productosAPI, { supermercado, maximo })
  const productos = ordenarProductos(filtrados, orden)

  function cambiarMaximo(opcion) {
    setMaximo(opcion === 'Cualquiera' ? 'Cualquiera' : parseFloat(opcion))
  }

  if (cargando) {
    return <p>Cargando...</p>
  }

  if (error) {
    return (
      <div className="seccion stack">
        <p className="error">
          🛜
          <br />
          Sin conexión
        </p>

        <div className="row">
          <button
            className="btn"
            type="button"
            onClick={reintentar}
          >
            Reintentar
          </button>

          <button
            className="btn btn-secundario"
            type="button"
            onClick={cargarDatosLocales}
          >
            Cargar datos locales
          </button>
        </div>
      </div>
    )
  }

  return (
    <section className="seccion stack">
      {datosLocales && (
        <p className="card-meta" role="status">
          Datos de ejemplo: la API no responde.
        </p>
      )}

      <img
        className="banner"
        src={bannerInicio}
        alt="Banner de inicio"
      />

      <SelectorOrden valor={orden} onCambio={setOrden} />

      <div className="field">
        Supermercado
        <Chips
          opciones={['Todos', ...supermercadosAPI]}
          valor={supermercado}
          onCambio={setSupermercado}
        />
      </div>

      <div className="field">
        Precio máximo
        <Chips
          opciones={PRECIOS_MAXIMOS}
          valor={maximo === 'Cualquiera' ? 'Cualquiera' : maximo + ' €'}
          onCambio={cambiarMaximo}
        />
      </div>

      <p className="card-meta">{productos.length} productos</p>

      <ListaProductos
        productos={productos}
        vacio="No hay productos."
      />
    </section>
  )
}