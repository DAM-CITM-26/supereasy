import { describe, it, expect } from 'vitest'
import { buscarProductos } from './logica.js'

const productos = [
  { id: 1, nombre: 'Leche entera' },
  { id: 2, nombre: 'Pan de molde' },
  { id: 3, nombre: 'Arroz redondo' },
]

describe('buscarProductos', () => {

  it('encuentra productos sin distinguir mayúsculas y minúsculas', () => {
    const resultado = buscarProductos(productos, '  LECHE  ')

    expect(resultado).toEqual([productos[0]])
  })

  it('devuelve una lista vacía si el texto está vacío o contiene espacios', () => {
    expect(buscarProductos(productos, '')).toEqual([])
    expect(buscarProductos(productos, '   ')).toEqual([])
  })

  it('devuelve una lista vacía si no encuentra coincidencias', () => {
    const resultado = buscarProductos(productos, 'zanahoria')

    expect(resultado).toEqual([])
  })

})