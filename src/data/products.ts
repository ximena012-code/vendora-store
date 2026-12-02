export type Product = {
  id: string
  name: string
  price: number
  category: 'Audio' | 'Wearables' | 'Home' | 'Accessories'
  rating: number
  tag?: string
  description: string
  color: string
}

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Auralis ANC Headphones', price: 429000, category: 'Audio', rating: 4.8, tag: 'Best seller', description: 'Cancelación activa, 36h de batería y modo oficina.', color: '#1f6f5b' },
  { id: 'p2', name: 'Pulse Band Pro', price: 259000, category: 'Wearables', rating: 4.6, description: 'Seguimiento de sueño, SPO2 y entrenamiento.', color: '#2457d6' },
  { id: 'p3', name: 'Lumen Desk Lamp', price: 189000, category: 'Home', rating: 4.7, tag: 'New', description: 'Temperatura de color adaptable y USB-C.', color: '#b45309' },
  { id: 'p4', name: 'Nova Compact Speaker', price: 319000, category: 'Audio', rating: 4.5, description: 'Bluetooth 5.3, graves profundos y resistente al agua.', color: '#7c3aed' },
  { id: 'p5', name: 'Orbit Wireless Charger', price: 129000, category: 'Accessories', rating: 4.4, description: 'Carga 15W con alineación magnética.', color: '#0f766e' },
  { id: 'p6', name: 'Haven Smart Mug', price: 149000, category: 'Home', rating: 4.3, description: 'Mantiene temperatura 3 horas con app companion.', color: '#9f1239' },
  { id: 'p7', name: 'Stride Soft Case', price: 69000, category: 'Accessories', rating: 4.2, description: 'Protección slim con bolsillo para cable.', color: '#334155' },
  { id: 'p8', name: 'Atlas Sport Earbuds', price: 279000, category: 'Audio', rating: 4.7, tag: 'Sport', description: 'Hooks ergonómicos y modo ambiente.', color: '#0369a1' },
]

export const money = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)