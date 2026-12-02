import { Link } from 'react-router-dom'
import { PRODUCTS, money } from '../data/products'

export function Home() {
  const featured = PRODUCTS.slice(0, 3)
  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Tech lifestyle store</p>
          <h1>Compra rápida.<br />Diseño que se siente premium.</h1>
          <p className="lead">
            E-commerce frontend con catálogo, detalle, carrito persistente y checkout tipado.
            Hecho para lucir en portafolio y defenderse en entrevista.
          </p>
          <div className="actions">
            <Link className="btn primary" to="/catalog">Explorar catálogo</Link>
            <Link className="btn" to="/cart">Ver carrito</Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img
            className="hero-photo hero-photo-main"
            src={PRODUCTS[0].image}
            alt=""
          />
          <img
            className="hero-photo hero-photo-side"
            src={PRODUCTS[1].image}
            alt=""
          />
          <img
            className="hero-photo hero-photo-float"
            src={PRODUCTS[3].image}
            alt=""
          />
          <div className="hero-badge">React · TypeScript · Router</div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Destacados</h2>
          <Link to="/catalog">Ver todos</Link>
        </div>
        <div className="grid">
          {featured.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="product-card">
              <div className="swatch" style={{ backgroundImage: `url(${p.image})` }}>
                {p.tag ? <em>{p.tag}</em> : null}
              </div>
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
