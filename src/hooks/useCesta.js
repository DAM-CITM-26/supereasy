import { useContext } from 'react'
import { CestaContext } from '../context/CestaContext.jsx'

export default function useCesta() {
  const contexto = useContext(CestaContext)

  if (contexto === null) {
    throw new Error('useCesta debe utilizarse dentro de CestaProvider')
  }

  return contexto
}
