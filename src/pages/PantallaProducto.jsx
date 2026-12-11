import { useParams } from "react-router-dom"
import useProducto from "../hooks/useProducto.js"
import { euros } from "../utils/logica.js"
import Vacio from "../components/Vacio"

export default function PantallaProducto() {
    const {id} = useParams()
    const {producto, cargando, error, reintentar}=useProducto(id)

    if(cargando){
        return <p>Cargando...</p>
    }
    if (error){
        return <p>Error: {error}</p>
    }
    if(!producto){
        return <Vacio icono="🍃" texto="No se ha encontrado el producto" enlace={{to: "/productos", texto: "Volver a Productos"}}/>
    }
    

    const supermercadosOrdenados = Object.keys(producto.precios).sort((a,b)=>producto.precios[a]-producto.precios[b])

    return (
        <section className="seccion stack">
            <article className="stack">
                <h2>{producto.nombre}</h2>
                <p className="card-meta">{/*producto.categoria*/}</p>
                <table className="tabla"><thead><tr><th>Supermercado</th><th>Precio</th></tr></thead><tbody>{supermercadosOrdenados.map((nombre, i)=>(<tr key={nombre}><td>{i===0?'🏆':''}{nombre}</td><td>{euros(producto.precios[nombre])}</td></tr>))}</tbody></table>

                {/*<div class="row">
                ${SelectorCantidad({ nombre: 'cesta-' + producto.id, etiqueta: 'En la cesta', valor: linea ? linea.cantidad : 0, min: 0, max: 20 })}
                ${MarcaSprint({ sprint: 3 })}
                </div>*/}
            </article>
        </section>
        )
      
}