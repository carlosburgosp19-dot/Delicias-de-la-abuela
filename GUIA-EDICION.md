# 📋 Guía rápida de edición — Delicias De la Abuela Restaurante

Este proyecto es una demo lista para producción. Toda la información configurable vive en dos archivos que puedes editar sin tocar código de componentes.

---

## 1. Datos del negocio — `src/data/business.js`

Edita aquí lo que se muestra en header, footer, hero y checkout:

| Campo | Qué cambiar | Ejemplo |
|-------|-------------|---------|
| `name` | Nombre comercial | `'Delicias De la Abuela Restaurante'` |
| `tagline` | Subtítulo | `'Gastro-Bar'` |
| `whatsapp` | WhatsApp con código país (sin `+`) | `'573214264440'` |
| `whatsappLink` | Enlace WhatsApp absoluto | `'https://wa.me/573214264440'` |
| `phone` | Teléfono para llamar | `'321 4264440'` |
| `phoneLink` | Enlace tel: | `'tel:+573214264440'` |
| `address` | Dirección exacta | `'Santa Cruz de Lorica, Córdoba, Colombia'` |
| `googleMaps` | Enlace de Google Maps | `'https://maps.google.com/...'` |
| `rating` | Calificación numérica (deja `null` si no hay verificada) | `null` |
| `reviews` | Cantidad de reseñas públicas | `131` |
| `testimonials` | Testimonios reales `[]` hasta agregarlos | `[]` |
| `hours.weekdays` | Lunes a viernes | `{ open: '10:00', close: '23:30' }` |
| `hours.weekend` | Sábados y domingos | `{ open: '10:00', close: '24:00' }` |
| `deliveryCost` | Costo base de domicilio en COP | `6000` |
| `paymentMethods` | Métodos de pago | `['Efectivo', 'Nequi', 'Daviplata', 'Transferencia']` |

> El indicador **"Abierto ahora / Cerrado"** se calcula solo con la hora real de Colombia (`America/Bogota`) a partir de `hours`. No hace falta tocarlo.

---

## 2. Carta y platos — `src/data/menu.js`

Edita categorías (`categories`) y platos (`menu`). Los precios están en **COP** (sin decimales) y son datos de demostración.

Cada plato tiene:
- `id`: identificador único
- `name`: nombre del plato
- `description`: descripción corta
- `price`: precio en COP (entero)
- `category`: una de las categorías definidas
- `tags`: arreglo opcional (`'Recomendado'`, `'Para compartir'`, `'Nuevo'`)
- `image`: ruta local `/images/menu/<id>.jpg`

Las imágenes ya están descargadas en `public/images/menu/`. Si agregas platos nuevos, agrega también su imagen en esa carpeta.

---

## 3. Créditos de imágenes

Las imágenes provienen de Wikimedia Commons (licencias CC BY / CC BY-SA / CC0). Consulta `public/images/CREDITS.md` para ver fuentes y licencias. Si usas esas fotos en producción, debes incluir atribución visible (hay un enlace "Créditos de imágenes" en el footer).

---

## 4. Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

---

## 5. Despliegue en Vercel

Sube a GitHub, conecta con Vercel. El `vercel.json` incluye la regla SPA para rutas como `/qr`.
