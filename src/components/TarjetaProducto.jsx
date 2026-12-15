import EtiquetaSuper from './EtiquetaSuper.jsx'
import { euros, precioMinimo, precioPorUnidad, superMasBarato } from '../utils/logica.js'
import { Link } from 'react-router-dom'
import estilos from './TarjetaProducto.module.css'

export default function TarjetaProducto({ producto }) {
  return (
    <Link to={`/producto/${producto.id}`} className={estilos.card}>
      <div className={estilos.cuerpo}>
        <h3>{producto.nombre}</h3>
        <p>
          <b className={estilos.precio}>{euros(precioMinimo(producto))}</b>{' '}
          <span className="card-meta">
            · {euros(precioPorUnidad(producto))}/{producto.unidad}
          </span>
        </p>
        <EtiquetaSuper nombre={superMasBarato(producto)} />
      </div>
    </Link>
  )
}
