import Vacio from '../components/Vacio.jsx'
import ListaProductos from '../components/ListaProductos.jsx'
import useBusquedaProductos from '../hooks/useBusquedaProductos.js'

export default function Buscar() {
  const {
    texto,
    setTexto,
    resultados,
    cargando,
    error,
    busquedaRealizada,
    reintentar,
    datosLocales,
    cargarDatosLocales
  } = useBusquedaProductos()

  return (
    <section className="seccion stack">

      {datosLocales && (
        <p className="card-meta" role="status">
          Datos de ejemplo: la API no responde.
        </p>
      )}

      <label
        className="oculto"
        htmlFor="busqueda-productos"
      >
        Busca un producto
      </label>

      <input
        id="busqueda-productos"
        className="buscador"
        type="search"
        placeholder="Busca en SuperEasy..."
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
      />

      {/* Estado de carga */}
      {cargando && (
        <p role="status">Cargando productos...</p>
      )}

      {/* Estado de error */}
      {!cargando && error && (
        <div className="vacio" role="alert">
          <p>No se han podido cargar los productos.</p>

          <div className="row">
            <button
              className="btn"
              type="button"
              onClick={reintentar}
            >
              UPS!!! 🤯 Reintentar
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
      )}

      {/* Estado inicial */}
      {!cargando && !error && texto.trim() === '' && (
        <Vacio
          icono="🔍"
          texto="Empieza a hacer tu compra"
        />
      )}

      {/* Esperando al debounce */}
      {!cargando && !error && texto.trim() !== '' && !busquedaRealizada && (
        <p role="status">Buscando...</p>
      )}

      {/* Mostrar resultados */}
      {!cargando && !error && busquedaRealizada && (
        <ListaProductos
          productos={resultados}
          vacio="No se han encontrado productos."
        />
      )}

    </section>
  )
}