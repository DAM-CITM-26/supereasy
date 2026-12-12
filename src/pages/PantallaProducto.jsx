import { useParams } from 'react-router-dom'
import useProducto from '../hooks/useProducto.js'
import useCesta from '../hooks/useCesta.js'
import { euros } from '../utils/logica.js'
import Vacio from '../components/Vacio.jsx'
import SelectorCantidad from '../components/SelectorCantidad.jsx'

export default function PantallaProducto() {
  const { id } = useParams()
  const { producto, cargando, error, reintentar } = useProducto(id)

  const {
    cesta,
    actualizarCantidad
  } = useCesta()

  if (cargando) {
    return <p>Cargando...</p>
  }

  if (error) {
    return (
      <div className="seccion stack">
        <p>Error: {error}</p>
        <button type="button" onClick={reintentar}>
          Reintentar
        </button>
      </div>
    )
  }

  if (!producto) {
    return (
      <Vacio
        icono="🍃"
        texto="No se ha encontrado el producto"
        enlace={{
          to: '/productos',
          texto: 'Volver a Productos'
        }}
      />
    )
  }

  // Buscar si el producto ya está en la cesta
  const linea = cesta.find(
    (linea) => linea.productoId === producto.id
  )

  const cantidad = linea?.cantidad ?? 0

  // Actualizar la cantidad mediante el Context
  function cambiarCantidadProducto(nuevaCantidad) {
    actualizarCantidad(producto.id, nuevaCantidad)
  }

  // Ordenar supermercados por precio
  const supermercadosOrdenados = Object.keys(producto.precios).sort(
    (a, b) => producto.precios[a] - producto.precios[b]
  )

  return (
    <section className="seccion stack">
      <article className="stack">

        <h2>{producto.nombre}</h2>

        <p className="card-meta">
          {producto.categoria}
        </p>

        <table className="tabla">
          <thead>
            <tr>
              <th>Supermercado</th>
              <th>Precio</th>
            </tr>
          </thead>

          <tbody>
            {supermercadosOrdenados.map((nombre, i) => (
              <tr key={nombre}>
                <td>{i === 0 ? '🏆 ' : ''}{nombre}</td>
                <td>{euros(producto.precios[nombre])}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="row">
          <SelectorCantidad
            nombre={'cesta-' + producto.id}
            etiqueta="En la cesta"
            valor={cantidad}
            min={0}
            max={20}
            onCambio={cambiarCantidadProducto}
          />
        </div>

      </article>
    </section>
  )
}
