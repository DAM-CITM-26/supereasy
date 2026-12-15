import { describe, it, expect } from 'vitest'
import { cambiarCantidad } from './logica.js'

describe('cambiarCantidad', () => {
  // Caso normal: la cesta está vacía y se añade un producto
  it('añade un producto que no estaba en la cesta', () => {
    const resultado = cambiarCantidad([], 7, 1)
    expect(resultado).toEqual([{ productoId: 7, cantidad: 1 }])
  })

  // Caso normal: el producto ya estaba y se suma
  it('suma a la cantidad que ya había', () => {
    const cesta = [{ productoId: 7, cantidad: 2 }]
    expect(cambiarCantidad(cesta, 7, 1)).toEqual([{ productoId: 7, cantidad: 3 }])
  })

  // Caso límite: llega a 0, así que se quita de la cesta
  it('quita el producto cuando la cantidad llega a 0', () => {
    const cesta = [{ productoId: 7, cantidad: 1 }]
    expect(cambiarCantidad(cesta, 7, -1)).toEqual([])
  })

  // Es pura: no modifica la cesta que recibe (si lo hiciera, React no vería el cambio)
  it('no modifica la cesta original', () => {
    const cesta = [{ productoId: 7, cantidad: 2 }]
    cambiarCantidad(cesta, 7, 1)
    expect(cesta).toEqual([{ productoId: 7, cantidad: 2 }])
  })
})