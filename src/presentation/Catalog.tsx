import type { Product } from '../domain/product'
const currency = new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH' })
export function Catalog({ products }: { products: readonly Product[] }) {
  return (
    <main>
      <h1>Овочі з теплиць</h1>
      <p>Демонстраційний каталог</p>
      {products.length ? (
        <ul>
          {products.map((p) => (
            <li key={p.id}>
              {p.name} — {currency.format(p.priceKopiykyPerKg / 100)} / кг
            </li>
          ))}
        </ul>
      ) : (
        <p>Поки немає товарів у наявності.</p>
      )}
    </main>
  )
}
