import { adaptarPrecios } from "../utils/adaptarDatos"
const DIRECCION = 'https://prices.openfoodfacts.org/api/v1/prices?currency=EUR&location__osm_address_country_code=ES&size=100'
let productosPromise = null
// async: dentro se puede usar await, y devuelve una promesa
async function cargarProductos() {
  // 1.er await: fetch devuelve una promesa. await espera a que
  //    llegue la respuesta: el status y las cabeceras
  const respuesta = await fetch(DIRECCION)
  if (!respuesta.ok) {
    // throw: la promesa de pedirLista se rechaza con este error
    throw new Error(`La API respondió ${respuesta.status}`)
  }
  // 2.º await: el cuerpo llega después. json() devuelve otra
  //    promesa: await espera a tenerlo entero, ya como objeto
  const datos = await respuesta.json()
  const paginasRestantes=[]
  
  for (let pagina = 2; pagina <= datos.pages; pagina++) {
    paginasRestantes.push(fetch(`${DIRECCION}&page=${pagina}`))
  }
  const respuestas = await Promise.all(paginasRestantes)
  const datosPaginas = await Promise.all(respuestas.map(async (respuesta) => {
    if (!respuesta.ok) {
      throw new Error(`Error al consultar la página ${pagina}`)
    }
    return respuesta.json()
  }))
    
  const registros = [...datos.items]
  datosPaginas.forEach((pagina)=>{registros.push(...pagina.items)})
  const productos = adaptarPrecios(registros)
  return productos
}
export function pedirProductos(){
  if(!productosPromise){
    productosPromise=cargarProductos().catch((error)=>{
      productosPromise=null
      throw error
    })
  }
  return productosPromise
}