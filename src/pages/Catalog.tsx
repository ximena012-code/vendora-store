import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS, money } from '../data/products'

const CATS = ['All', 'Audio', 'Wearables', 'Home', 'Accessories'] as const

export function Catalog() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<(typeof CATS)[number]>('All')

  const list = useMemo(() => {
    return PRODUCTS.filter(p => {
      const okCat = cat === 'All' || p.category === cat
      const s = q.trim().toLowerCase()
      const okQ = !s || p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s)
      return okCat && okQ
    })
  }, [q, cat])

  return (
    <div className="page">
      <div className="section-head">
        <h1>Catálogo</h1>
        <input className="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar productos..." />
      </div>
      <div className="chips">
        {CATS.map(c => (
          <button key={c} className={cat === c ? 'chip active' : 'chip'} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <p className="muted">{list.length} productos</p>
      <div className="grid">
        {list.map(p => (
          <Link key={p.id} to={`/product/${p.id}`} className="product-card">
            <div className="swatch" style={{ backgroundImage: `url(${p.image})` }}>{p.tag && <em>{p.tag}</em>}</div>
            <div className="meta">
              <span className="cat">{p.category}</span>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <strong>{money(p.price)}</strong>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}