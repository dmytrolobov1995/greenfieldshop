import { describe, expect, it } from 'vitest'
import type { Product } from '../domain/product'
import { listAvailable } from './catalog'

const createMockProducts = (stockGrams: number[]): readonly Product[] => {
  return stockGrams.map((grams) => ({
    id: `mock-${grams}`,
    name: `Товар ${grams}`,
    priceKopiykyPerKg: grams * 100,
    stockGrams: grams,
  })) as readonly Product[]
}

describe('listAvailable', () => {
  it('фільтрує товари з позитивним залишком і зберігає порядок', async () => {
    const input = createMockProducts([20, 0, -1, 10])
    const readCatalog = async (): Promise<readonly Product[]> => input
    const result = await listAvailable(readCatalog)
    expect(result).toEqual(createMockProducts([20, 10]))
  })

  it('повертає порожній масив коли всі товари мають нульовий або негативний залишок', async () => {
    const input = createMockProducts([0, -1])
    const readCatalog = async (): Promise<readonly Product[]> => input
    const result = await listAvailable(readCatalog)
    expect(result).toEqual([])
  })
})
