import { createRoot } from 'react-dom/client'
import { listAvailable } from '../application/catalog'
import { readDemoCatalog } from '../infrastructure/demoCatalog'
import { Catalog } from '../presentation/Catalog'
import { About } from '../presentation/About'
const element = document.getElementById('root')
if (!element) throw new Error('Missing root element')
const root = createRoot(element)
listAvailable(readDemoCatalog)
  .then((products) =>
    root.render(
      <>
        <About />
        <Catalog products={products} />
      </>,
    ),
  )
  .catch(() =>
    root.render(
      <>
        <About />
        <p role="alert">Не вдалося завантажити каталог.</p>
      </>,
    ),
  )
