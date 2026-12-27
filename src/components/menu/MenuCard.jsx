import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Minus, X, Check } from 'lucide-react'
import { useCartContext } from '@/context/CartContext'
import { formatPriceCOP } from '@/utils/whatsapp'

const TAG_STYLES = {
  Recomendado: 'bg-[#D89A52] text-[#11100E] border-transparent',
  'Para compartir': 'bg-[#151412] text-[#F6F2EA] border-white/20',
  Nuevo: 'bg-[#F6F2EA] text-[#11100E] border-transparent',
}

const FALLBACK_IMG = '/images/sections/banner-noche.jpg'

export default function MenuCard({ product, showDescription = false }) {
  const { items, add, setQty, remove } = useCartContext()
  const [justAdded, setJustAdded] = useState(false)
  const inCart = items.find((i) => i.id === product.id)
  const qty = inCart ? inCart.qty : 0
  const tags = Array.isArray(product.tags) ? product.tags : []

  const handleAdd = () => {
    add(product.id)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 900)
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group relative flex flex-col h-full"
    >
      <div className="relative aspect-square bg-[#ECE6DA] rounded-2xl overflow-hidden mb-3 shadow-lg shadow-black/0 group-hover:shadow-black/40 transition-shadow duration-500">
        <img
          src={product.image || FALLBACK_IMG}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-[opacity,transform] duration-700 ease-out"
          onError={(e) => {
            // FIX: antes se ocultaba la imagen; ahora usa una imagen de respaldo (una sola vez)
            if (!e.currentTarget.dataset.fallback) {
              e.currentTarget.dataset.fallback = '1'
              e.currentTarget.src = FALLBACK_IMG
            } else {
              e.currentTarget.style.display = 'none'
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
        {tags.length > 0 && (
          <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className={`px-2 py-0.5 rounded-lg text-[9px] font-body font-bold uppercase tracking-tight border ${TAG_STYLES[tag] || 'bg-[#151412] text-[#F6F2EA] border-white/20'}`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <motion.button
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.85 }}
          onClick={handleAdd}
          className={`absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shadow-lg transition-colors ${
            justAdded ? 'bg-[#10B981] text-white' : 'bg-[#11100E] text-[#F6F2EA] hover:bg-[#D89A52] hover:text-[#11100E]'
          }`}
          aria-label={`Agregar ${product.name}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={justAdded ? 'ok' : 'plus'}
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              transition={{ duration: 0.18 }}
              className="flex"
            >
              {justAdded ? <Check size={15} strokeWidth={2.5} /> : <Plus size={15} strokeWidth={2} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
        {/* Onda al agregar */}
        <AnimatePresence>
          {justAdded && (
            <motion.span
              key="ripple"
              initial={{ scale: 0.5, opacity: 0.6 }}
              animate={{ scale: 2.4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute bottom-3 right-3 w-9 h-9 rounded-full border-2 border-[#10B981]"
            />
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-between items-baseline gap-2">
        <h3 className="font-body font-bold text-[#F6F2EA] text-sm leading-snug line-clamp-2">{product.name}</h3>
        <span className="font-body font-bold text-[#D89A52] text-sm whitespace-nowrap">{formatPriceCOP(product.price)}</span>
      </div>
      {showDescription && product.description && (
        <p className="mt-1 text-[#B8B0A4] text-xs leading-relaxed line-clamp-2">{product.description}</p>
      )}

      <AnimatePresence initial={false}>
        {qty > 0 && (
          <motion.div
            key="qty"
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-2 border border-white/10 bg-[#151412] px-2 py-1 rounded-lg">
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={() => setQty(product.id, qty - 1)}
                  className="w-5 h-5 flex items-center justify-center text-[#B8B0A4] hover:text-white transition-colors"
                  aria-label={`Quitar una unidad de ${product.name}`}
                >
                  <Minus size={12} strokeWidth={2} />
                </motion.button>
                <span className="relative w-4 h-4 overflow-hidden text-center text-[10px] font-body font-bold text-[#F6F2EA]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={qty}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      {qty}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={() => add(product.id)}
                  className="w-5 h-5 flex items-center justify-center text-[#B8B0A4] hover:text-[#D89A52] transition-colors"
                  aria-label={`Agregar una unidad de ${product.name}`}
                >
                  <Plus size={12} strokeWidth={2} />
                </motion.button>
              </div>
              <motion.button
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.8 }}
                onClick={() => remove(product.id)}
                className="text-[10px] font-body font-bold text-[#C2410C] hover:text-[#C2410C]/80 transition-colors p-1"
                aria-label={`Eliminar ${product.name} del carrito`}
              >
                <X size={12} strokeWidth={2} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}
