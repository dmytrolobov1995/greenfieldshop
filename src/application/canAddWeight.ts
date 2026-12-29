export function canAddWeight(stockGrams: number, inCartGrams: number, addGrams: number): boolean {
  if (!Number.isSafeInteger(stockGrams)) return false
  if (!Number.isSafeInteger(inCartGrams)) return false
  if (!Number.isSafeInteger(addGrams)) return false
  if (stockGrams < 0) return false
  if (inCartGrams < 0) return false
  if (addGrams <= 0) return false
  if (inCartGrams + addGrams > stockGrams) return false
  return true
}
