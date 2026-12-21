import type { ReadCatalog } from '../application/catalog'
export const readDemoCatalog: ReadCatalog = async () => [
  { id: 'cucumber', name: 'Огірки', priceKopiykyPerKg: 6500, stockGrams: 5000 },
  { id: 'tomato', name: 'Помідори', priceKopiykyPerKg: 8900, stockGrams: 3000 },
]
