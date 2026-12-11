import { Routes, Route, Navigate, Link } from 'react-router-dom'

import LayoutPrincipal from './components/LayoutPrincipal.jsx'
import Inicio from './pages/Inicio.jsx'
import Busqueda from './pages/Busqueda.jsx'
import PantallaProducto from './pages/PantallaProducto.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<LayoutPrincipal />}>

        {/* Pantalla inicial: redirige a Productos */}
        <Route
          index
          element={<Navigate to="/productos" replace />}
        />

        {/* Sección Productos */}
        <Route
          path="productos"
          element={<Inicio />}
        />

        {/* Sección Buscar */}
        <Route
          path="buscar"
          element={<Busqueda />}
        />

        {/* Página no encontrada */}
        <Route
          path="*"
          element={
            <div className="vacio">
              <h1>🍃</h1>
              <h2>Página no encontrada</h2>
              <Link to="/productos">Volver a Productos</Link>
            </div>
          }
        />
        <Route path="producto/:id" element={<PantallaProducto/>}/>

      </Route>
    </Routes>
  )
}
