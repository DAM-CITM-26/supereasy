import { describe, it, expect } from 'vitest'
import { adaptarPrecios } from './adaptarDatos.js'

// Crea un registro como los que devuelve Open Food Facts
function registro(supermercado, precio, pais = 'ES') {
  return {
    product_id: 5,
    product: { product_name: 'Leche' },
    location: { osm_address_country_code: pais, osm_brand: supermercado },
    currency: 'EUR',
    price: precio,
  }
}

describe('adaptarPrecios', () => {
  it('junta los precios de un producto de varios supermercados', () => {
    const resultado = adaptarPrecios([registro('Mercadona', 0.95), registro('Lidl', 0.89)])
    expect(resultado[0].precios).toEqual({ Mercadona: 0.95, Lidl: 0.89 })
  })

  it('descarta los precios que no son de España', () => {
    expect(adaptarPrecios([registro('Tesco', 1.2, 'GB')])).toEqual([])
  })

  it('se queda con el precio más bajo del mismo supermercado', () => {
    const resultado = adaptarPrecios([registro('Dia', 1.1), registro('Dia', 0.99)])
    expect(resultado[0].precios.Dia).toBe(0.99)
  })
})