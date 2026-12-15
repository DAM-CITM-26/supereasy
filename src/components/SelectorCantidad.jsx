import estilos from './SelectorCantidad.module.css'

export default function SelectorCantidad({ nombre, etiqueta, valor, min, max, onCambio }) {
    return (
      <div className={estilos.cantidad}>
        <span>{etiqueta}</span>
        <button type="button" data-accion={`${nombre}-menos`} disabled={valor <= min} aria-label="Menos" onClick={()=>onCambio(valor-1)}>−</button>
        <output aria-live="polite">{valor}</output>
        <button type="button" data-accion={`${nombre}-mas`} disabled={valor >= max} aria-label="Más" onClick={()=>onCambio(valor+1)}>+</button>
      </div>)
  }