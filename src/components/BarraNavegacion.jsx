
import lupa from '../assets/Lupa.svg'
import carrito from '../assets/Carrito.svg'

import { NavLink } from 'react-router-dom'

export default function BarraNavegacion() {
  return (
    <nav className="pestanas" aria-label="Navegación principal">

      <NavLink
        to="/productos"
        end
        className={({ isActive }) => isActive ? 'activa' : ''}
      >
        <img src={carrito} alt="Productos" />
      </NavLink>

      <NavLink
        to="/buscar"
        end
        className={({ isActive }) => isActive ? 'activa' : ''}
      >
        <img src={lupa} alt="Buscar" />
      </NavLink>

      <NavLink
        to="/cesta"
        end
        className={({ isActive }) => isActive ? 'activa' : ''}
      >
        Cesta
      </NavLink>

    </nav>
  )
}
