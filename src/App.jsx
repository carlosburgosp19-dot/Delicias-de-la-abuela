import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ShoppingCart, ChevronRight } from 'lucide-react'
import { CartProvider, useCartContext } from '@/context/CartContext'
import { menu } from '@/data/menu'
import { formatPriceCOP } from '@/utils/whatsapp'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import QrPage from './pages/QrPage'
import CartBottomSheet from './components/cart/CartBottomSheet'

// FIX: la barra tenía `flex` + `hidden sm:block` (en móvil NUNCA se veía, y en
// escritorio `block` rompía el layout flex), se mostraba con el carrito vacío
// y usaba `z-55`, clase que no existe en Tailwind 3.
const FloatingCartBar = () => {
  const { count, total, sheetOpen, setSheetOpen, bump } = useCartContext()
  const visible = count > 0 && !sheetOpen

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="floating-cart"
          type="button"
          onClick={() => setSheetOpen(true)}
          initial={{ y: 100, opacity: 0, x: '-50%' }}
          animate={{ y: 0, opacity: 1, x: '-50%' }}
          exit={{ y: 100, opacity: 0, x: '-50%' }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed bottom-4 left-1/2 z-[55] w-[calc(100%-2rem)] max-w-md flex items-center justify-between gap-3 bg-[#D89A52] text-[#11100E] px-4 py-3 rounded-xl font-body font-bold text-sm shadow-2xl shadow-black/50 hover:bg-[#C6863E] transition-colors"
          aria-label="Abrir carrito"
        >
          <span className="flex items-center gap-2 min-w-0">
            <motion.span
              key={bump}
              animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 0.45 }}
              className="flex shrink-0"
            >
              <ShoppingCart size={16} strokeWidth={2.2} />
            </motion.span>
            <span className="truncate">
              Ver pedido · {count} {count === 1 ? 'ítem' : 'ítems'}
            </span>
          </span>
          <span className="flex items-center gap-1 shrink-0">
            <motion.span key={total} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              {formatPriceCOP(total)}
            </motion.span>
            <ChevronRight size={16} strokeWidth={2.2} />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

// Sube al inicio al cambiar de página (si no hay #ancla).
// Solo depende de pathname: cambiar ?cat= dentro de la carta no debe mover el scroll.
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/qr" element={<QrPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Respeta "reducir movimiento" del sistema operativo */}
      <MotionConfig reducedMotion="user">
        <CartProvider menuItems={menu}>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#0B0A09] text-[#F6F2EA] selection:bg-[#D89A52]/30">
            <Header />
            {/* FIX: `overflow-hidden` rompía los elementos `sticky` (pestañas de categorías) */}
            <main className="flex-grow relative overflow-x-clip">
              <AnimatedRoutes />
            </main>
            <Footer />
            <CartBottomSheet />
            <FloatingCartBar />
          </div>
        </CartProvider>
      </MotionConfig>
    </BrowserRouter>
  )
}
