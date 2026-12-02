export type Product = {
  id: string
  name: string
  price: number
  category: 'Audio' | 'Wearables' | 'Home' | 'Accessories'
  rating: number
  tag?: string
  description: string
  image: string
}

/** Studio / editorial product photography (Unsplash). */
export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Sony WH-1000XM5',
    price: 1_599_000,
    category: 'Audio',
    rating: 4.8,
    tag: 'Best seller',
    description: 'Audífonos over-ear con cancelación de ruido líder, 30h de batería y micrófonos HD.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p2',
    name: 'Apple Watch Series 10',
    price: 1_899_000,
    category: 'Wearables',
    rating: 4.7,
    description: 'Pantalla más grande, ECG, SpO2 y seguimiento avanzado de sueño y entrenamiento.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p3',
    name: 'Minimal Desk Lamp',
    price: 429_000,
    category: 'Home',
    rating: 4.6,
    tag: 'New',
    description: 'Lámpara de escritorio con luz cálida regulable y acabado mate.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p4',
    name: 'Bose SoundLink Flex',
    price: 749_000,
    category: 'Audio',
    rating: 4.7,
    description: 'Parlante Bluetooth portátil con graves limpios y diseño resistente al agua.',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p5',
    name: 'MagSafe Charging Stand',
    price: 389_000,
    category: 'Accessories',
    rating: 4.5,
    description: 'Base de carga magnética 15W con cable trenzado y acabado aluminio.',
    image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p6',
    name: 'Ceramic Pour-Over Set',
    price: 219_000,
    category: 'Home',
    rating: 4.4,
    description: 'Set de café en cerámica mate para ritual matutino en escritorio.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p7',
    name: 'Leather Everyday Tote',
    price: 699_000,
    category: 'Accessories',
    rating: 4.8,
    description: 'Tote de cuero full-grain con bolsillo laptop y correas reforzadas.',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p8',
    name: 'AirPods Pro (2ª gen)',
    price: 1_099_000,
    category: 'Audio',
    rating: 4.6,
    tag: 'Audio',
    description: 'Earbuds con ANC adaptativo, audio espacial y estuche MagSafe.',
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1200&q=80',
  },
]

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1400&q=80'

export const money = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)
