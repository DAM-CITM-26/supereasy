import { Link } from "react-router-dom"
import estilos from "./Vacio.module.css"


export default function Vacio({ icono, texto, enlace }) {
  return (
    <div className="vacio">
      <p className={estilos.icono} aria-hidden="true">{icono}</p>
      <p>{texto}</p>

      {enlace && (
        <Link to={enlace.to}>
          {enlace.texto}
        </Link>
      )}
    </div>
    
  )
}
