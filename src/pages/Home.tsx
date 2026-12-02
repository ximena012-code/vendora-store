import { Link } from 'react-router-dom'
import { HERO_IMAGE, PRODUCTS, money } from '../data/products'

export function Home() {
  const featured = PRODUCTS.slice(0, 3)
  const spotlight = PRODUCTS[0]

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Tech lifestyle store</p>
          <h1>Compra rápida.<br />Diseño que se siente premium.</h1>
          <p className="lead">
            Catálogo curado, detalle de producto, carrito persistente y checkout tipado.
            Una demo de e-commerce lista para portafolio.
          </p>
          <div className="actions">
            <Link className="btn primary" to="/catalog">Explorar catálogo</Link>
            <Link className="btn" to={`/product/${spotlight.id}`}>Ver {spotlight.name}</Link>
          </div>
        </div>

        <div className="hero-stage">
          <div
            className="hero-glow"
            style={{ backgroundImage: `url(${HERO_IMAGE})` }}
            aria-hidden="true"
          />
          <div className="hero-orb hero-orb-a" aria-hidden="true" />
          <div className="hero-orb hero-orb-b" aria-hidden="true" />
          <figure className="hero-visual">
            <img src={HERO_IMAGE} alt="" />
            <figcaption className="hero-caption">
              <div>
                <span className="cat">{spotlight.category}</span>
                <strong>{spotlight.name}</strong>
              </div>
              <span>{money(spotlight.price)}</span>
            </figcaption>
          </figure>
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
