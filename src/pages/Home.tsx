import { Link } from 'react-router-dom'
import { PRODUCTS, money } from '../data/products'

export function Home() {
  const featured = PRODUCTS.slice(0, 3)
  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Tech lifestyle store</p>
          <h1>Productos claros.<br/>Checkout sin fricción.</h1>
          <p className="lead">Demo de e-commerce frontend con catálogo, detalle, carrito persistente y checkout tipado.</p>
          <div className="actions">
            <Link className="btn primary" to="/catalog">Ver catálogo</Link>
            <Link className="btn" to="/cart">Ir al carrito</Link>
          </div>
        </div>
        <div className="hero-panel">
          <strong>Entregables del proyecto</strong>
          <ul>
            <li>React Router multi-page</li>
            <li>Context API + localStorage</li>
            <li>TypeScript estricto</li>
            <li>UI responsive lista para demo</li>
          </ul>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Destacados</h2>
          <Link to="/catalog">Ver todos</Link>
        </div>
        <div className="grid">
          {featured.map(p => (
            <Link key={p.id} to={`/product/${p.id}`} className="product-card">
              <div className="swatch" style={{ background: p.color }} />
              <div className="meta">
                <span className="cat">{p.category}</span>
                <h3>{p.name}</h3>
                <strong>{money(p.price)}</strong>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}