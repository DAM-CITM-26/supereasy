import estilos from './EtiquetaSuper.module.css'

export default function EtiquetaSuper({ nombre }) {
  return <span className={`${estilos.etiqueta} ${estilos.rapida}`}>Más barato en {nombre}</span>
}
