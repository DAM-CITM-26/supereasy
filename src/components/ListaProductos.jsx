import TarjetaProducto from "./TarjetaProducto"
import Vacio from "./Vacio"
import estilos from "./ListaProductos.module.css"


function ListaProductos({ productos, vacio }) {
    if (productos.length === 0) return <Vacio icono="🍃" texto={vacio} enlace={{to: "/productos", texto: "Volver a Productos"}}/>
    return (<div className={estilos.grid}>{productos.map((producto) => (<TarjetaProducto key={producto.id} producto={producto} />))}</div>)
}

export default ListaProductos
