# Delicias De la Abuela Restaurante · Gastro-Bar

Carta digital mobile-first con pedidos por WhatsApp y código QR de mesa.
Stack: React 19 + Vite + Tailwind CSS + Framer Motion + React Router.

## Scripts

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Producción (Vite copia public/ automáticamente)
npm run preview  # Previsualizar build
npm run lint     # Oxlint
```

## Archivos de configuración del negocio (editar antes de publicar)

- `src/data/business.js` — nombre, WhatsApp, teléfono, dirección, Google Maps, horarios, costo de domicilio, métodos de pago.
- `src/data/menu.js` — categorías y platos (datos de demostración, reemplazar con la carta real).

## Estructura de imágenes

Todas las imágenes están en `public/images/` y se copian a `dist/` automáticamente por Vite:

- `public/images/menu/<id>.jpg` — foto de cada plato
- `public/images/sections/` — hero, banners, ambiente
- `public/images/CREDITS.md` — fuentes y licencias de imágenes (Wikimedia Commons)

## Rutas

- `/` — Página principal con carta, carrito y checkout
- `/qr` — Generador de código QR de mesa
- `/?mesa=N` — Preselecciona "En mesa" con el número N
- `/?cat=<categoría>` — Filtra la carta por categoría

## Datos pendientes de confirmar por el restaurante

- Precios de los platos (son datos de demostración)
- Dirección exacta y enlace de Google Maps
- Horarios de atención (configurados como ejemplo)
- Costo base de domicilio
- Métodos de pago disponibles
- Calificación y número real de reseñas (actualmente 131, sin calificación numérica)
- Testimonios reales (arreglo vacío, se puede agregar)
