# Vendora Store

Tienda frontend completa (catálogo → detalle → carrito → checkout) hecha con **React + TypeScript + React Router**.

Pensada para portafolio de **Frontend Developer**: flujo real de compra, estado global del carrito, UI responsive y arquitectura por carpetas.

## Por qué sirve en entrevistas
- Ruteo multi-página
- TypeScript tipado
- Estado compartido (Context)
- Filtros/búsqueda en catálogo
- Carrito persistente (`localStorage`)
- Checkout con validación de formulario
- README claro y listo para demo

## Stack
React 18 · TypeScript · Vite · React Router DOM

## Correr
```bash
npm install
npm run dev
```

## Estructura
```
src/
  components/   # UI reutilizable
  context/      # CartContext
  data/         # catálogo mock
  pages/        # Home, Catalog, Product, Cart, Checkout, Success
  styles/       # CSS
```

## Autora
Ximena Sarrazola — https://github.com/ximena012-code