import { Link } from 'react-router-dom'
export function Success() {
  return (
    <div className="page">
      <h1>Pedido confirmado</h1>
      <p className="lead">Flujo de checkout completado. Este éxito demuestra validación + navegación tipada.</p>
      <Link className="btn primary" to="/catalog">Seguir comprando</Link>
    </div>
  )
}