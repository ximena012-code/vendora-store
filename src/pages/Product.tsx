import { Link, useParams } from 'react-router-dom'
import { PRODUCTS, money } from '../data/products'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

export function Product() {
  const { id } = useParams()
  const product = PRODUCTS.find(p => p.id === id)
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [ok, setOk] = useState(false)

  if (!product) {
    return <div className="page"><h1>Producto no encontrado</h1><Link to="/catalog">Volver</Link></div>
  }

  return (
    <div className="page product">
      <div className="swatch xl" style={{ backgroundImage: `url(${product.image})` }} role="img" aria-label={product.name} />
      <div>
        <p className="cat">{product.category} · ★ {product.rating}</p>
        <h1>{product.name}</h1>
        <p className="lead">{product.description}</p>
        <strong className="price">{money(product.price)}</strong>
        <div className="actions">
          <input type="number" min={1} value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value) || 1))} />
          <button className="btn primary" onClick={() => { add(product, qty); setOk(true) }}>Agregar al carrito</button>
          <Link className="btn" to="/cart">Ver carrito</Link>
        </div>
        {ok && <p className="ok pop-in">Añadido al carrito.</p>}
      </div>
    </div>
  )
}