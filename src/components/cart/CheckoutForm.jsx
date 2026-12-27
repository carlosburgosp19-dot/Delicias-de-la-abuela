import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MapPin, Clock, User, CreditCard, Bike, Store, Utensils, CheckCircle2 } from 'lucide-react'
import { useCartContext } from '@/context/CartContext'
import { useBusinessHours } from '@/hooks/useBusinessHours'
import { business as biz } from '@/data/business'
import { formatPriceCOP, buildWhatsAppMessage } from '@/utils/whatsapp'

const MODES = [
  { id: 'Domicilio', Icon: Bike },
  { id: 'Recoger en el local', Icon: Store },
  { id: 'En mesa', Icon: Utensils },
]

const fieldMotion = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: 'auto' },
  exit: { opacity: 0, height: 0 },
  transition: { duration: 0.25 },
}

export default function CheckoutForm() {
  const [searchParams] = useSearchParams()
  const { items, total, clear, setSheetOpen } = useCartContext()
  const { isOpen: restaurantIsOpen } = useBusinessHours(biz.hours)
  const mesaParam = searchParams.get('mesa')
  const [mode, setMode] = useState(mesaParam ? 'En mesa' : 'Domicilio')
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [table, setTable] = useState(mesaParam || '')
  const [payment, setPayment] = useState(
    Array.isArray(biz?.paymentMethods) && biz.paymentMethods.length > 0
      ? biz.paymentMethods[0]
      : 'Efectivo'
  )
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  // FIX: antes el domicilio se RESTABA del total (subtotal = total - delivery)
  // y el total final no lo incluía. Ahora se suma correctamente.
  const delivery = mode === 'Domicilio' ? (typeof biz?.deliveryCost === 'number' ? biz.deliveryCost : 0) : 0
  const subtotal = total
  const grandTotal = subtotal + delivery

  const validate = () => {
    const next = {}
    if (!name.trim()) next.name = 'Ingresa tu nombre'
    if (mode === 'Domicilio' && !address.trim()) next.address = 'Ingresa tu dirección o barrio'
    if (mode === 'En mesa' && !table.trim()) next.table = 'Ingresa el número de mesa'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSend = (e) => {
    e.preventDefault()
    if (!validate()) return
    if (!restaurantIsOpen) {
      setErrors({ closed: 'El restaurante está cerrado. Intenta más tarde o llama para confirmar horarios.' })
      return
    }

    const order = {
      business: biz,
      customer: { mode, name: name.trim(), address: address.trim(), table: table.trim() },
      items,
      subtotal,
      delivery,
      total: grandTotal,
      payment,
      notes: notes.trim(),
    }
    const text = buildWhatsAppMessage({ order })
    const whatsappUrl = biz?.whatsappLink || 'https://wa.me/573214264440'

    // FIX: window.open(..., 'noopener') SIEMPRE devuelve null, por lo que el
    // "fallback" se ejecutaba también y WhatsApp se abría dos veces.
    const link = document.createElement('a')
    link.href = `${whatsappUrl}?text=${text}`
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setSent(true)
  }

  const handleTableChange = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 3)
    setTable(val)
  }

  const maxLen = { name: 50, address: 100, notes: 200 }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-6 space-y-3"
      >
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
          className="flex justify-center text-emerald"
        >
          <CheckCircle2 size={48} strokeWidth={1.5} />
        </motion.div>
        <h3 className="font-display font-bold text-cream text-lg">¡Pedido listo en WhatsApp!</h3>
        <p className="text-stone text-xs leading-relaxed">
          Confirma el envío en WhatsApp. Si ya lo enviaste, puedes vaciar el carrito.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <button
            type="button"
            onClick={() => { clear(); setSheetOpen(false) }}
            className="flex-1 btn-emerald"
          >
            Ya lo envié, vaciar carrito
          </button>
          <button type="button" onClick={() => setSent(false)} className="flex-1 btn-ghost">
            Volver al pedido
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSend} className="space-y-4" noValidate>
      <AnimatePresence>
        {errors.closed && (
          <motion.div
            {...fieldMotion}
            className="p-3 rounded-lg bg-amber/10 border border-amber/20 text-amber text-xs text-center overflow-hidden"
          >
            {errors.closed}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display font-bold text-cream text-sm">Modalidad de pedido</h3>
        <Clock size={14} className="text-stone/50" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {MODES.map(({ id, Icon }) => (
          <motion.button
            key={id}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => { setMode(id); if (id !== 'En mesa') setTable(''); setErrors({}) }}
            className={`relative flex flex-col items-center gap-1 px-2 py-2 rounded-lg text-[11px] font-body border leading-tight transition-colors ${
              mode === id
                ? 'text-inkText border-amber font-bold'
                : 'border-white/20 text-stone hover:border-stone hover:text-cream'
            }`}
            aria-pressed={mode === id}
          >
            {mode === id && (
              <motion.span
                layoutId="checkout-mode-pill"
                className="absolute inset-0 rounded-lg bg-amber z-0"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex flex-col items-center gap-1">
              <Icon size={14} strokeWidth={2} />
              {id}
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence initial={false} mode="popLayout">
        {mode === 'Domicilio' && (
          <motion.div key="address" {...fieldMotion} className="space-y-2 overflow-hidden">
            <label htmlFor="checkout-address" className="flex items-center gap-1.5 text-[11px] font-body text-stone uppercase tracking-wider">
              <MapPin size={14} strokeWidth={2} /> Dirección / Barrio
            </label>
            <input
              id="checkout-address"
              type="text"
              autoComplete="street-address"
              placeholder="Ej. Barrio San José, carrera 5 # 10-20"
              value={address}
              onChange={(e) => setAddress(e.target.value.slice(0, maxLen.address))}
              className={`input-field ${errors.address ? 'border-amber ring-1 ring-amber' : ''}`}
              maxLength={maxLen.address}
              aria-invalid={Boolean(errors.address)}
            />
            {errors.address && <p className="text-[10px] text-amber mt-1">{errors.address}</p>}
          </motion.div>
        )}

        {mode === 'En mesa' && (
          <motion.div key="table" {...fieldMotion} className="space-y-2 overflow-hidden">
            <label htmlFor="checkout-table" className="flex items-center gap-1.5 text-[11px] font-body text-stone uppercase tracking-wider">
              <Utensils size={14} strokeWidth={2} /> Número de mesa
            </label>
            <input
              id="checkout-table"
              type="text"
              inputMode="numeric"
              placeholder="Ej. 5"
              value={table}
              onChange={handleTableChange}
              className={`input-field ${errors.table ? 'border-amber ring-1 ring-amber' : ''}`}
              maxLength={3}
              aria-invalid={Boolean(errors.table)}
            />
            {errors.table && <p className="text-[10px] text-amber mt-1">{errors.table}</p>}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-2">
        <label htmlFor="checkout-name" className="flex items-center gap-1.5 text-[11px] font-body text-stone uppercase tracking-wider">
          <User size={14} strokeWidth={2} /> Nombre
        </label>
        <input
          id="checkout-name"
          type="text"
          autoComplete="name"
          placeholder="Tu nombre"
          value={name}
          onChange={(e) => setName(e.target.value.slice(0, maxLen.name))}
          className={`input-field ${errors.name ? 'border-amber ring-1 ring-amber' : ''}`}
          maxLength={maxLen.name}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && <p className="text-[10px] text-amber mt-1">{errors.name}</p>}
      </div>

      <div className="space-y-2">
        <label htmlFor="checkout-payment" className="flex items-center gap-1.5 text-[11px] font-body text-stone uppercase tracking-wider">
          <CreditCard size={14} strokeWidth={2} /> Método de pago
        </label>
        <select
          id="checkout-payment"
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
          className="input-field"
        >
          {(Array.isArray(biz?.paymentMethods) && biz.paymentMethods.length > 0 ? biz.paymentMethods : ['Efectivo']).map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="checkout-notes" className="flex items-center gap-1.5 text-[11px] font-body text-stone uppercase tracking-wider">
          <Mail size={14} strokeWidth={2} /> Observaciones (opcional)
        </label>
        <textarea
          id="checkout-notes"
          rows={2}
          placeholder="Ej. sin cebolla, punto de cocción medio…"
          value={notes}
          onChange={(e) => setNotes(e.target.value.slice(0, maxLen.notes))}
          className="input-field resize-none"
          maxLength={maxLen.notes}
        />
      </div>

      <div className="pt-3 border-t border-white/10 space-y-2">
        <div className="flex items-center justify-between text-xs font-body text-stone">
          <span>Subtotal</span>
          <span>{formatPriceCOP(subtotal)}</span>
        </div>
        <AnimatePresence initial={false}>
          {delivery > 0 && (
            <motion.div {...fieldMotion} className="flex items-center justify-between text-xs font-body text-stone overflow-hidden">
              <span>Domicilio</span>
              <span>{formatPriceCOP(delivery)}</span>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="flex items-center justify-between font-body font-bold text-cream">
          <span>Total</span>
          <motion.span key={grandTotal} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            {formatPriceCOP(grandTotal)}
          </motion.span>
        </div>
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="w-full btn-emerald"
      >
        Enviar pedido por WhatsApp ({formatPriceCOP(grandTotal)})
      </motion.button>
      <p className="text-[10px] text-stone/60 text-center">
        Se abrirá WhatsApp con tu pedido listo para confirmar. El carrito se conserva hasta que confirmes el envío.
      </p>
    </form>
  )
}
