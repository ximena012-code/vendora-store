import { Link, NavLink, useLocation } from 'react-router-dom'
import { ReactNode, useEffect, useRef, useState } from 'react'
import { useCart } from '../context/CartContext'

export function Shell({ children }: { children: ReactNode }) {
  const { count } = useCart()
  const location = useLocation()
  const prev = useRef(count)
  const [bump, setBump] = useState(false)

  useEffect(() => {
    if (count !== prev.current) {
      setBump(true)
      const t = window.setTimeout(() => setBump(false), 450)
      prev.current = count
      return () => window.clearTimeout(t)
    }
  }, [count])

  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand">Vendo<span>ra</span></Link>
        <nav>
          <NavLink to="/catalog">Catálogo</NavLink>
          <NavLink to="/cart" className={bump ? 'cart-link bump' : 'cart-link'}>
            Carrito · {count}
          </NavLink>
        </nav>
      </header>
      <main key={location.pathname} className="route-view">
        {children}
      </main>
      <footer className="foot">
        <span>Vendora · Frontend portfolio by Ximena</span>
        <a href="https://github.com/ximena012-code/vendora-store" target="_blank" rel="noreferrer">Código en GitHub</a>
      </footer>
    </div>
  )
}
