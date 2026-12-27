import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useAnimationControls } from 'framer-motion'
import { Menu, ShoppingCart, ChevronRight, X } from 'lucide-react'
import { useBusinessHours } from '@/hooks/useBusinessHours'
import { business } from '@/data/business'
import { useCartContext } from '@/context/CartContext'

const navLinks = [
  { section: 'menu', label: 'Menú' },
  { section: 'destacados', label: 'Destacados' },
  { section: 'bebidas', label: 'Bebidas' },
  { section: 'nosotros', label: 'Nosotros' },
  { section: 'ubicacion', label: 'Ubicación' },
]

const mobileList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
}
const mobileItem = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { isOpen, status } = useBusinessHours(business.hours)
  const { count, setSheetOpen, bump } = useCartContext()
  const cartControls = useAnimationControls()
  const { scrollY, scrollYProgress } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12))

  // Sacude el carrito cada vez que se agrega un producto
  useEffect(() => {
    if (bump > 0) {
      cartControls.start({ rotate: [0, -14, 12, -8, 6, 0], scale: [1, 1.15, 1], transition: { duration: 0.5 } })
    }
  }, [bump, cartControls])

  const goToSection = (sectionId) => {
    setMenuOpen(false)
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(`/#${sectionId}`)
    }
  }

  const handleOrderNow = () => {
    setMenuOpen(false)
    if (count > 0) {
      setSheetOpen(true)
    } else {
      window.open(business.whatsappLink || 'https://wa.me/573214264440', '_blank', 'noopener,noreferrer')
    }
  }

  const handleLogoClick = () => {
    setMenuOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
    } else {
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [])

  // Bloquea el scroll del fondo mientras el menú móvil está abierto
  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [menuOpen])

  return (
    <>
      <motion.header
        initial={{ y: -64 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`sticky top-0 z-50 backdrop-blur-md border-b transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? 'bg-[#0B0A09]/95 border-white/10 shadow-lg shadow-black/40'
            : 'bg-[#0B0A09]/70 border-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 h-14 flex items-center justify-between gap-3 relative">
          <button
            onClick={handleLogoClick}
            className="group flex items-center gap-2 min-w-0"
            aria-label="Ir al inicio"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-7 h-7 shrink-0 rounded-full bg-[#D89A52] flex items-center justify-center"
            >
              <span className="text-[#11100E] font-bold text-[10px]">A</span>
            </motion.div>
            <span className="hidden sm:inline font-display font-semibold text-[#F6F2EA] text-sm tracking-tight uppercase truncate">
              {business.name}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6 text-xs font-body uppercase tracking-wider text-[#B8B0A4]">
            {navLinks.map((link) => (
              <button
                key={link.section}
                onClick={() => goToSection(link.section)}
                className="relative hover:text-white transition-colors text-[11px] py-1 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:bg-[#D89A52] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span
              className={`hidden min-[400px]:inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-body font-bold uppercase tracking-wider border ${
                isOpen
                  ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/30'
                  : 'bg-[#C2410C]/10 text-[#C2410C] border-[#C2410C]/30'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-[#10B981] animate-pulse' : 'bg-[#C2410C]'}`}></span>
              {status}
            </span>

            <motion.button
              animate={cartControls}
              whileTap={{ scale: 0.9 }}
              className="relative w-9 h-9 flex items-center justify-center rounded-lg border border-white/15 bg-surface text-cream hover:bg-surface/80 transition-colors"
              aria-label={`Carrito (${count} productos)`}
              onClick={() => setSheetOpen(true)}
            >
              <ShoppingCart size={16} strokeWidth={2} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                    className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D89A52] text-[#11100E] text-[9px] font-bold flex items-center justify-center"
                  >
                    {count > 9 ? '9+' : count}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleOrderNow}
              className="flex items-center gap-1.5 bg-[#D89A52] text-[#11100E] font-body font-medium text-xs px-3 py-2 rounded-lg hover:bg-[#C6863E] transition-colors"
            >
              Pedir ahora <ChevronRight size={12} strokeWidth={2} />
            </motion.button>

            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-white/15 bg-surface text-cream hover:bg-surface/80 transition-colors"
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
            >
              <Menu size={18} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Barra de progreso de lectura */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#D89A52] origin-left"
        />
      </motion.header>

      {/* FIX: el menú móvil estaba DENTRO del <header> con backdrop-blur; un
          `position: fixed` dentro de un elemento con backdrop-filter queda
          recortado al tamaño del header. Además z-60 no existe en Tailwind 3. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] bg-[#0B0A09]/[0.98] backdrop-blur-sm md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
          >
            <div className="absolute top-3 right-4">
              <motion.button
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                onClick={() => setMenuOpen(false)}
                className="w-9 h-9 rounded-lg border border-white/15 bg-surface text-cream flex items-center justify-center"
                aria-label="Cerrar menú"
              >
                <X size={18} strokeWidth={2} />
              </motion.button>
            </div>
            <div className="max-w-[520px] mx-auto px-6 pt-24">
              <motion.nav
                variants={mobileList}
                initial="hidden"
                animate="show"
                className="flex flex-col items-start gap-5 font-display text-[#F6F2EA]"
              >
                {navLinks.map((link) => (
                  <motion.button
                    variants={mobileItem}
                    key={link.section}
                    onClick={() => goToSection(link.section)}
                    className="hover:text-[#D89A52] transition-colors text-[26px]"
                  >
                    {link.label}
                  </motion.button>
                ))}
                <motion.button
                  variants={mobileItem}
                  onClick={() => {
                    setMenuOpen(false)
                    navigate('/qr')
                  }}
                  className="hover:text-[#D89A52] transition-colors text-[26px] mt-4"
                >
                  QR Mesas
                </motion.button>
                <motion.span
                  variants={mobileItem}
                  className={`mt-6 inline-flex items-center gap-1.5 text-xs font-body uppercase tracking-wider ${isOpen ? 'text-[#10B981]' : 'text-[#C2410C]'}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-[#10B981] animate-pulse' : 'bg-[#C2410C]'}`} />
                  {status}
                </motion.span>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
