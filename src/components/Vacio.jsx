import { Link } from "react-router-dom"


export default function Vacio({ icono, texto, enlace }) {
  return (
    <div className="vacio">
      <p className="icono" aria-hidden="true">{icono}</p>
      <p>{texto}</p>

      {enlace && (
        <Link to={enlace.to}>
          {enlace.texto}
        </Link>
      )}
    </div>
    
  )
}
