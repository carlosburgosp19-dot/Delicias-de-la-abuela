import { motion } from 'framer-motion'
import { categories } from '@/data/menu'

export default function CategoryTabs({ active, onChange }) {
  return (
    // FIX: era `sticky top-0`, quedaba escondido detrás del header (también sticky top-0, z-50).
    // Ahora se pega justo debajo del header (h-14 = 56px).
    <div className="sticky top-14 z-20 -mx-4 md:mx-0 bg-[#0B0A09]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[720px] mx-auto px-4">
        <div className="flex overflow-x-auto no-scrollbar gap-2 py-3 px-1" role="tablist" aria-label="Categorías de la carta">
          {categories.map((cat) => {
            const isActive = active === cat.id
            return (
              <motion.button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                whileTap={{ scale: 0.94 }}
                onClick={() => onChange(cat.id)}
                className={`relative flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-body font-medium transition-colors whitespace-nowrap border ${
                  isActive
                    ? 'text-[#11100E] font-bold border-transparent'
                    : 'text-[#B8B0A4] hover:text-[#F6F2EA] hover:border-white/20 border-transparent'
                }`}
              >
                {/* Píldora que se desliza entre categorías */}
                {isActive && (
                  <motion.span
                    layoutId="category-pill"
                    className="absolute inset-0 rounded-full bg-[#F3ECE0] shadow-sm"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
