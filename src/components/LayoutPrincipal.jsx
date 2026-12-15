import { Outlet } from 'react-router-dom'
import BarraNavegacion from './BarraNavegacion.jsx'
import estilos from './LayoutPrincipal.module.css'

export default function LayoutPrincipal() {
  return (
    <>
      <header className={estilos.cabecera}>
        <h1>SuperEasy</h1>
      </header>

      <main>
        <Outlet />
      </main>

      <BarraNavegacion />
    </>
  )
}