
import { NavLink } from 'react-router-dom'

import casa from '../assets/Casa.svg'
import lupa from '../assets/Lupa.svg'
import carrito from '../assets/Carrito.svg'

import estilos from './BarraNavegacion.module.css'

export default function BarraNavegacion() {
  return (
    <nav className={estilos.pestanas} aria-label="Navegación principal">

      <NavLink
        to="/productos"
        end
        className={({ isActive }) => isActive ? estilos.activa : ''}
      >
        <img src={casa} alt="" aria-hidden="true" />
      </NavLink>

      <NavLink
        to="/buscar"
        end
        className={({ isActive }) => isActive ? estilos.activa : ''}
      >
        <img src={lupa} alt="" aria-hidden="true" />
      </NavLink>

      <NavLink
        to="/cesta"
        end
        className={({ isActive }) => isActive ? estilos.activa : ''}
      >
        <img src={carrito} alt="" aria-hidden="true" />
      </NavLink>

    </nav>
  )
}
