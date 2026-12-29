import { describe, expect, it } from 'vitest'
import { canAddWeight } from './canAddWeight'

describe('canAddWeight', () => {
  it('повертає true, коли вага в кошику разом із доданою не перевищує залишок', () => {
    expect(canAddWeight(1000, 750, 250)).toBe(true)
  })

  it('повертає true, коли додається мінімальна допустима вага', () => {
    expect(canAddWeight(1000, 0, 1)).toBe(true)
  })

  it('повертає false, коли додана вага перевищує залишок', () => {
    expect(canAddWeight(1000, 750, 251)).toBe(false)
  })

  it('повертає false, коли залишок дорівнює нулю', () => {
    expect(canAddWeight(0, 0, 1)).toBe(false)
  })

  it('повертає false, коли вага в кошику вже перевищує залишок', () => {
    expect(canAddWeight(1000, 1001, 1)).toBe(false)
  })

  it('повертає false, коли додана вага дорівнює нулю', () => {
    expect(canAddWeight(1000, 0, 0)).toBe(false)
  })

  it('повертає false, коли залишок відємний', () => {
    expect(canAddWeight(-1, 0, 1)).toBe(false)
  })

  it('повертає false, коли вага в кошику відємна', () => {
    expect(canAddWeight(1000, -1, 1)).toBe(false)
  })

  it('повертає false, коли додана вага дробова', () => {
    expect(canAddWeight(1000, 0, 0.5)).toBe(false)
  })

  it('повертає false, коли залишок дорівнює NaN', () => {
    expect(canAddWeight(NaN, 0, 1)).toBe(false)
  })

  it('повертає false, коли залишок дорівнює Infinity', () => {
    expect(canAddWeight(Infinity, 0, 1)).toBe(false)
  })

  it('повертає false, коли залишок є небезпечним цілим числом', () => {
    const unsafe = Number.MAX_SAFE_INTEGER + 2
    expect(canAddWeight(unsafe, 0, 1)).toBe(false)
  })
})
