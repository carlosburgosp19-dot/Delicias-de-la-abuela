/* ============================================================
   DELICIAS DE LA ABUELA — CONFIGURACIÓN DEL NEGOCIO [EDITABLE]
   Reemplaza los valores marcados con [EDITABLE] por los datos
   reales del restaurante antes de publicar.
============================================================ */

export const business = {
  name: 'Delicias De la Abuela Restaurante',
  tagline: 'Gastro-Bar',
  // WhatsApp con código de país (Colombia = 57), sin el símbolo +
  whatsapp: '573214264440',
  whatsappLink: 'https://wa.me/573214264440',
  phone: '321 4264440',
  phoneLink: 'tel:+573214264440',
  // Dirección exacta — editar antes de publicar
  address: 'Santa Cruz de Lorica, Córdoba, Colombia',
  // Enlace de Google Maps — editar antes de publicar
  googleMaps: 'https://maps.google.com/',
  // Calificación numérica (editable). Se deja null para no inventar estrellas.
  rating: null,
  // Contador público de reseñas (no inventar calificación)
  reviews: 131,
  // Testimonios reales — dejar vacío [] hasta que el dueño los agregue.
  // Ejemplo: [{ text: 'Excelente servicio y sabor.', source: 'Google' }]
  testimonials: [],
  // Horarios de atención (hora local Colombia, America/Bogota / UTC-5)
  hours: {
    weekdays: { open: '10:00', close: '23:30' }, // Lunes a viernes
    weekend: { open: '10:00', close: '24:00' },  // Sábados y domingos
  },
  deliveryCost: 6000, // costo base de domicilio en COP [EDITABLE]
  paymentMethods: ['Efectivo', 'Nequi', 'Daviplata', 'Transferencia'],
}
