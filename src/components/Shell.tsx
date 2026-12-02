import { Link, NavLink } from 'react-router-dom'
import { ReactNode } from 'react'
import { useCart } from '../context/CartContext'

export function Shell({ children }: { children: ReactNode }) {
  const { count } = useCart()
  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand">Vendo<span>ra</span></Link>
        <nav>
          <NavLink to="/catalog">Catálogo</NavLink>
          <NavLink to="/cart">Carrito · {count}</NavLink>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="foot">
        <span>Vendora · Frontend portfolio by Ximena</span>
        <a href="https://github.com/ximena012-code/vendora-store" target="_blank" rel="noreferrer">Código en GitHub</a>
      </footer>
    </div>
  )
}
