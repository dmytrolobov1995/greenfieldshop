import { createRoot } from 'react-dom/client'
import { listAvailable } from '../application/catalog'
import { readDemoCatalog } from '../infrastructure/demoCatalog'
import { Catalog } from '../presentation/Catalog'
const element = document.getElementById('root')
if (!element) throw new Error('Missing root element')
const root = createRoot(element)
listAvailable(readDemoCatalog)
  .then((products) => root.render(<Catalog products={products} />))
  .catch(() => root.render(<p role="alert">Не вдалося завантажити каталог.</p>))
