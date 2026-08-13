import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export const StickyMobileCart: React.FC = () => {
  const { summary } = useCart()

  if (summary.itemCount === 0) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3 lg:hidden bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none">
      <Link
        to="/cart"
        className="pointer-events-auto flex items-center justify-between rounded-2xl bg-[var(--color-red)] px-5 py-3.5 text-white shadow-[0_12px_32px_rgba(143,21,27,0.5)] active:scale-[0.98] transition-all border border-red-400/30"
      >
        <div className="flex items-center gap-3">
          <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-white/15 backdrop-blur-md">
            <ShoppingBag className="h-5 w-5 text-white" />
            <span className="absolute -top-1.5 -right-1.5 grid h-5 w-5 place-items-center rounded-full bg-[var(--color-gold)] text-[11px] font-black text-[var(--color-near-black)]">
              {summary.itemCount}
            </span>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-red-200">
              {summary.itemCount} {summary.itemCount === 1 ? 'Item' : 'Items'} in Cart
            </div>
            <div className="text-lg font-black text-white leading-none mt-0.5">
              ₹{summary.total}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-sm font-black uppercase text-amber-300">
          <span>View Cart</span>
          <ArrowRight className="h-4 w-4" />
        </div>
      </Link>
    </div>
  )
}
