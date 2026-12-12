
import { NavLink } from 'react-router-dom'

import casa from '../assets/Casa.svg'
import lupa from '../assets/Lupa.svg'
import carrito from '../assets/Carrito.svg'

export default function BarraNavegacion() {
  return (
    <nav className="pestanas" aria-label="Navegación principal">

      <NavLink
        to="/productos"
        end
        className={({ isActive }) => isActive ? 'activa' : ''}
      >
        <img src={casa} alt="" aria-hidden="true" />
      </NavLink>

      <NavLink
        to="/buscar"
        end
        className={({ isActive }) => isActive ? 'activa' : ''}
      >
        <img src={lupa} alt="" aria-hidden="true" />
      </NavLink>

      <NavLink
        to="/cesta"
        end
        className={({ isActive }) => isActive ? 'activa' : ''}
      >
        <img src={carrito} alt="" aria-hidden="true" />
      </NavLink>

    </nav>
  )
}
