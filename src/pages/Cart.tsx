import { Link } from 'react-router-dom'
import { money } from '../data/products'
import { useCart } from '../context/CartContext'

export function Cart() {
  const { items, setQty, remove, total } = useCart()
  if (!items.length) {
    return (
      <div className="page">
        <h1>Carrito vacío</h1>
        <p className="lead">Agrega productos desde el catálogo.</p>
        <Link className="btn primary" to="/catalog">Ir al catálogo</Link>
      </div>
    )
  }
  return (
    <div className="page">
      <h1>Carrito</h1>
      <div className="cart-list">
        {items.map(i => (
          <article key={i.id} className="cart-row">
            <div className="swatch sm" style={{ backgroundImage: `url(${i.image})` }} />
            <div>
              <h3>{i.name}</h3>
              <p>{money(i.price)}</p>
            </div>
            <input type="number" min={1} value={i.qty} onChange={e => setQty(i.id, Number(e.target.value) || 1)} />
            <strong>{money(i.price * i.qty)}</strong>
            <button className="btn" onClick={() => remove(i.id)}>Quitar</button>
          </article>
        ))}
      </div>
      <div className="cart-foot">
        <strong>Total: {money(total)}</strong>
        <Link className="btn primary" to="/checkout">Checkout</Link>
      </div>
    </div>
  )
}