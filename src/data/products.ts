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

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Sony WH-1000XM5',
    price: 1_599_000,
    category: 'Audio',
    rating: 4.8,
    tag: 'Best seller',
    description: 'Audífonos over-ear con cancelación de ruido líder, 30h de batería y micrófonos HD.',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'p2',
    name: 'Apple Watch Series 10',
    price: 1_899_000,
    category: 'Wearables',
    rating: 4.7,
    description: 'Pantalla más grande, ECG, SpO2 y seguimiento avanzado de sueño y entrenamiento.',
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'p3',
    name: 'Philips Hue Play Bar',
    price: 429_000,
    category: 'Home',
    rating: 4.6,
    tag: 'New',
    description: 'Barra de luz inteligente RGB para TV o escritorio, sincronizable con Hue Bridge.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'p4',
    name: 'JBL Charge 5',
    price: 749_000,
    category: 'Audio',
    rating: 4.7,
    description: 'Parlante Bluetooth portátil IP67, graves potentes y powerbank integrado.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'p5',
    name: 'Anker MagGo 3-en-1',
    price: 389_000,
    category: 'Accessories',
    rating: 4.5,
    description: 'Estación MagSafe para iPhone, Apple Watch y AirPods con carga rápida 15W.',
    image: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'p6',
    name: 'Ember Temperature Control Mug 2',
    price: 519_000,
    category: 'Home',
    rating: 4.4,
    description: 'Taza inteligente que mantiene tu bebida a la temperatura exacta hasta 1.5h.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcc036?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'p7',
    name: 'Peak Design Everyday Sling 6L',
    price: 699_000,
    category: 'Accessories',
    rating: 4.8,
    description: 'Bandolera técnica para cámara y laptop con acceso lateral y materiales weatherproof.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'p8',
    name: 'Samsung Galaxy Buds3 Pro',
    price: 899_000,
    category: 'Audio',
    rating: 4.6,
    tag: 'Sport',
    description: 'Earbuds con ANC adaptativo, audio espacial y resistencia al sudor IP57.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80',
  },
]

export const money = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)
