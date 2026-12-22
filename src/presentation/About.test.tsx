import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { About } from './About'

describe('About', () => {
  it('містить заголовок «Про нас» і текст «Свіжі овочі з власних теплиць щодня.»', () => {
    const html = renderToStaticMarkup(<About />)
    expect(html).toContain('Про нас')
    expect(html).toContain('Свіжі овочі з власних теплиць щодня.')
  })

  it('містить зображення https://images.unsplash.com/photo-1772187633909-d5f59071cbf2?w=1200 з описом «Теплиця зі свіжими овочами»', () => {
    const html = renderToStaticMarkup(<About />)
    expect(html).toContain('https://images.unsplash.com/photo-1772187633909-d5f59071cbf2?w=1200')
    expect(html).toContain('Теплиця зі свіжими овочами')
  })
})
