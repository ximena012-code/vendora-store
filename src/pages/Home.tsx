import { Link } from 'react-router-dom'
import { PRODUCTS, money } from '../data/products'

export function Home() {
  const featured = PRODUCTS.slice(0, 3)
  const phoneItems = PRODUCTS.slice(0, 4)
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

        <div className="hero-stage" aria-hidden="true">
          <div className="hero-orb hero-orb-a" />
          <div className="hero-orb hero-orb-b" />
          <div className="phone">
            <div className="phone-bezel">
              <div className="phone-notch" />
              <div className="phone-screen">
                <div className="phone-status">
                  <span>9:41</span>
                  <span className="phone-brand">Vendora</span>
                  <span>●●</span>
                </div>
                <div className="phone-hero-mini">
                  <p>Novedades</p>
                  <strong>Audio & lifestyle</strong>
                </div>
                <div className="phone-list">
                  {phoneItems.map((p) => (
                    <div key={p.id} className="phone-row">
                      <div
                        className="phone-thumb"
                        style={{ backgroundImage: `url(${p.image})` }}
                      />
                      <div>
                        <strong>{p.name}</strong>
                        <span>{money(p.price)}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="phone-tabbar">
                  <span className="on">Home</span>
                  <span>Catálogo</span>
                  <span>Carrito</span>
                </div>
              </div>
            </div>
          </div>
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
