import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { money } from '../data/products'
import { useCart } from '../context/CartContext'

export function Checkout() {
  const { items, total, clear } = useCart()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('Medellín')
  const [err, setErr] = useState('')

  if (!items.length) {
    return <div className="page"><h1>No hay items</h1><Link to="/catalog">Catálogo</Link></div>
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.includes('@') || !city.trim()) {
      setErr('Completa nombre, email válido y ciudad.')
      return
    }
    clear()
    nav('/success')
  }

  return (
    <div className="page checkout">
      <form onSubmit={submit} className="form-card">
        <h1>Checkout</h1>
        <label>Nombre<input value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Email<input value={email} onChange={e => setEmail(e.target.value)} type="email" /></label>
        <label>Ciudad<input value={city} onChange={e => setCity(e.target.value)} /></label>
        {err && <p className="err">{err}</p>}
        <button className="btn primary" type="submit">Confirmar pedido · {money(total)}</button>
      </form>
      <aside className="form-card">
        <h2>Resumen</h2>
        {items.map(i => <p key={i.id}>{i.qty}× {i.name}</p>)}
        <strong>Total {money(total)}</strong>
      </aside>
    </div>
  )
}