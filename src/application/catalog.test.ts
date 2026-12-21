import { it, expect } from 'vitest'
import { listAvailable } from './catalog'
it('показує лише товари із додатним залишком', async () => {
  const cucumber = { id: '1', name: 'Огірки', priceKopiykyPerKg: 6500, stockGrams: 500 }
  expect(
    await listAvailable(async () => [cucumber, { ...cucumber, id: '2', stockGrams: 0 }]),
  ).toEqual([cucumber])
})
it('повертає порожній список для порожнього каталогу', async () => {
  expect(await listAvailable(async () => [])).toEqual([])
})
