import { Link } from 'react-router-dom'

import useCesta from '../hooks/useCesta.js'
import useProductos from '../hooks/useProductos.js'

import SelectorCantidad from '../components/SelectorCantidad.jsx'
import Vacio from '../components/Vacio.jsx'

import {
  euros,
  precioMinimo
} from '../utils/logica.js'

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
    reintentar,
    datosLocales,
    cargarDatosLocales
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

        {datosLocales && (
          <p className="card-meta" role="status">
            Datos de ejemplo: la API no responde.
          </p>
        )}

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

  // Calcular el precio total estimado de la cesta
  const totalCesta = lineasDisponibles.reduce(
    (total, linea) => {
      const precio = precioMinimo(linea.producto)
      return total + precio * linea.cantidad
    },
    0
  )

  const totalRedondeado = Math.round(totalCesta * 100) / 100

  return (
    <section className="seccion stack">

      <h2>Mi cesta</h2>

      {datosLocales && (
        <p className="card-meta" role="status">
          Datos de ejemplo: la API no responde.
        </p>
      )}

      {/* Productos seleccionados */}
      <ul className="list">
        {lineas.map((linea) => {
          const producto = linea.producto

          return (
            <li key={linea.productoId}>
              {producto ? (
                <>
                  <div className="crece stack">
                    <Link
                      to={`/producto/${producto.id}`}
                      className="enlace-fila"
                    >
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
                  <span className="crece">
                    Producto no disponible
                  </span>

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

      {/* Total de la cesta */}
      <section className="formulario stack">
        <h3>Total de la cesta</h3>

        <p>
          Total estimado: <strong>{euros(totalRedondeado)}</strong>
        </p>

        <p className="card-meta">
          Calculado utilizando el precio más bajo disponible de cada producto.
        </p>

        {presupuesto === null ? (
          <p>Introduce un presupuesto para comprobar tu gasto.</p>
        ) : totalRedondeado > presupuesto ? (
          <p role="status">
            Te pasas del presupuesto en{' '}
            {euros(totalRedondeado - presupuesto)}.
          </p>
        ) : (
          <p role="status">
            Estás dentro del presupuesto.
          </p>
        )}
      </section>

      {/* Vaciar cesta */}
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
