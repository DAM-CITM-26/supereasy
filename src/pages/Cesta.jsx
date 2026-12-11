import { Link } from 'react-router-dom'
import useCesta from '../hooks/useCesta.js'
import useProductos from '../hooks/useProductos.js'
import SelectorCantidad from '../components/SelectorCantidad.jsx'
import Vacio from '../components/Vacio.jsx'

import {
  euros,
  precioMinimo,
  totalesPorSuper
} from '../utils/logica.js'

import { SUPERMERCADOS } from '../data/supermercados.js'

export default function Cesta() {
  const {
    cesta,
    presupuesto,
    setPresupuesto,
    actualizarCantidad,
    vaciarCesta
  } = useCesta()

  const {
    productos,
    cargando,
    error,
    reintentar
  } = useProductos()

  // Buscar los datos de cada producto de la cesta
  const lineas = cesta.map((linea) => {
    const producto = productos.find(
      (p) => String(p.id) === String(linea.productoId)
    )

    return {
      ...linea,
      producto: producto ?? null
    }
  })

  const lineasDisponibles = lineas.filter(
    (linea) => linea.producto !== null
  )

  // Estado: cesta vacía
  if (cesta.length === 0) {
    return (
      <section className="seccion stack">
        <h2>Mi cesta</h2>

        <Vacio
          icono="🧺"
          texto="Tu cesta está vacía. Añade productos desde su ficha."
          enlace={{
            to: '/productos',
            texto: 'Ver productos'
          }}
        />
      </section>
    )
  }

  // Estado: cargando productos
  if (cargando) {
    return <p role="status">Cargando cesta...</p>
  }

  // Estado: error
  if (error) {
    return (
      <div className="seccion stack" role="alert">
        <p>No se han podido cargar los productos.</p>
        <p>{error}</p>

        <button
          className="btn"
          type="button"
          onClick={reintentar}
        >
          Reintentar
        </button>
      </div>
    )
  }

  // Preparar los productos disponibles
  const cestaDisponible = lineasDisponibles.map((linea) => ({
    productoId: linea.producto.id,
    cantidad: linea.cantidad
  }))

  // Calcular los totales por supermercado
  const totales = totalesPorSuper(
    cestaDisponible,
    productos,
    SUPERMERCADOS
  )

  const nombres = Object.keys(totales).sort(
    (a, b) => totales[a] - totales[b]
  )

  const mejor = nombres[0] ?? null

  return (
    <section className="seccion stack">

      <h2>Mi cesta</h2>

      {/* Productos seleccionados */}
      <ul className="list">
        {lineas.map((linea) => {
          const producto = linea.producto

          return (
            <li key={linea.productoId}>
              {producto ? (
                <>
                  <div className="stack">
                    <Link to={`/producto/${producto.id}`}>
                      {producto.nombre}
                    </Link>

                    <span>
                      {euros(precioMinimo(producto))} / unidad
                    </span>
                  </div>

                  <SelectorCantidad
                    nombre={`cesta-${producto.id}`}
                    etiqueta=""
                    valor={linea.cantidad}
                    min={0}
                    max={20}
                    onCambio={(nuevaCantidad) =>
                      actualizarCantidad(producto.id, nuevaCantidad)
                    }
                  />
                </>
              ) : (
                <>
                  <span>Producto no disponible</span>

                  <button
                    className="btn btn-secundario"
                    type="button"
                    onClick={() =>
                      actualizarCantidad(linea.productoId, 0)
                    }
                  >
                    Quitar
                  </button>
                </>
              )}
            </li>
          )
        })}
      </ul>

      {/* Aviso de productos no disponibles */}
      {lineasDisponibles.length !== cesta.length && (
        <p role="status">
          Algunos productos guardados ya no están disponibles.
        </p>
      )}

      {/* Presupuesto */}
      <label className="field" htmlFor="presupuesto">
        Presupuesto (€)

        <input
          id="presupuesto"
          type="number"
          min="0"
          step="0.01"
          value={presupuesto ?? ''}
          onChange={(evento) =>
            setPresupuesto(
              evento.target.value === ''
                ? null
                : Number(evento.target.value)
            )
          }
        />
      </label>

      {/* Comparación de supermercados */}
      <section className="formulario stack">
        <h3>Comparación de supermercados</h3>

        {mejor !== null ? (
          <>
            <p>
              Lo más barato: <strong>{mejor}</strong>
              {' · '}
              {euros(totales[mejor])}
            </p>

            {presupuesto === null ? (
              <p>Introduce un presupuesto para comprobar el ahorro.</p>
            ) : totales[mejor] > presupuesto ? (
              <p>
                Te pasas del presupuesto en{' '}
                {euros(totales[mejor] - presupuesto)}.
              </p>
            ) : (
              <p>Estás dentro del presupuesto.</p>
            )}

            <table className="tabla">
              <thead>
                <tr>
                  <th>Supermercado</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {nombres.map((nombre) => (
                  <tr key={nombre}>
                    <td>{nombre}</td>
                    <td>{euros(totales[nombre])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <p>
            Ningún supermercado tiene todos los productos de tu cesta.
          </p>
        )}
      </section>

      <button
        className="btn btn-secundario"
        type="button"
        onClick={vaciarCesta}
      >
        Vaciar cesta
      </button>

    </section>
  )
}
