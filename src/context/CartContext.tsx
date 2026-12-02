import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react'
import { Product } from '../data/products'

export type CartItem = Product & { qty: number }

type CartCtx = {
  items: CartItem[]
  add: (p: Product, qty?: number) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
  count: number
  total: number
}

const Ctx = createContext<CartCtx | null>(null)
const KEY = 'vendora-cart-v1'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
  })

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(items)) }, [items])

  const api = useMemo<CartCtx>(() => ({
    items,
    add: (p, qty = 1) => setItems(prev => {
      const found = prev.find(i => i.id === p.id)
      if (found) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { ...p, qty }]
    }),
    remove: (id) => setItems(prev => prev.filter(i => i.id !== id)),
    setQty: (id, qty) => setItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i)),
    clear: () => setItems([]),
    count: items.reduce((a, b) => a + b.qty, 0),
    total: items.reduce((a, b) => a + b.qty * b.price, 0),
  }), [items])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useCart() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}