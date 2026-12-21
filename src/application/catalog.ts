import type { Product } from '../domain/product'
export type ReadCatalog = () => Promise<readonly Product[]>
export async function listAvailable(read: ReadCatalog) {
  return (await read()).filter((product) => product.stockGrams > 0)
}
