import { Menu, ShoppingBag, X, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navItems } from '../../data/restaurant'
import { Button } from '../ui/Button'
import { Logo } from '../brand/Logo'
import { useCart } from '../../context/CartContext'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { summary } = useCart()

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--color-near-black)]/94 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        {/* Left corner Logo */}
        <Logo />

        {/* Navigation items for Desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                [
                  'rounded-md px-4 py-2 text-sm font-extrabold uppercase transition hover:bg-white/8',
                  isActive ? 'bg-white/10' : '',
                ].join(' ')
              }
              key={item.href}
              style={({ isActive }) => ({
                color: '#fff7e8',
                opacity: isActive ? 1 : 0.72,
              })}
              to={item.href}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Right Action buttons */}
        <div className="flex items-center gap-3">
          {/* Cart Icon Link */}
          <NavLink
            to="/cart"
            aria-label="View Cart"
            className="relative grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/15 transition"
          >
            <ShoppingCart className="h-5 w-5 text-amber-400" />
            {summary.itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 grid h-5 w-5 place-items-center rounded-full bg-[var(--color-red)] text-[11px] font-black text-white shadow-md animate-pulse">
                {summary.itemCount}
              </span>
            )}
          </NavLink>

          {/* Desktop Order Now Button */}
          <div className="hidden lg:block">
            <Button asChild size="md" variant="red">
              <NavLink to="/menu">
                <ShoppingBag className="h-4 w-4" />
                Order Now
              </NavLink>
            </Button>
          </div>

          {/* Mobile Navigation Toggle Button */}
          <button
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 text-white lg:hidden"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {open && (
        <div className="border-t border-white/10 bg-[var(--color-near-black)] px-4 pb-5 lg:hidden animate-in slide-in-from-top duration-200">
          <div className="mx-auto grid max-w-7xl gap-2 pt-3">
            {navItems.map((item) => (
              <NavLink
                className="rounded-md px-3 py-3 text-sm font-extrabold uppercase [color:#fff7e8] opacity-80 hover:bg-white/8 hover:opacity-100"
                key={item.href}
                onClick={() => setOpen(false)}
                to={item.href}
              >
                {item.label}
              </NavLink>
            ))}

            <NavLink
              to="/cart"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-md bg-white/5 px-3 py-3 text-sm font-extrabold uppercase text-amber-400 border border-amber-500/20"
            >
              <span className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" />
                My Cart
              </span>
              <span className="rounded-full bg-[var(--color-red)] px-2 py-0.5 text-xs font-black text-white">
                {summary.itemCount} items
              </span>
            </NavLink>

            <Button asChild className="mt-2 w-full" size="lg" variant="red">
              <NavLink onClick={() => setOpen(false)} to="/menu">
                <ShoppingBag className="h-4 w-4" />
                Order Now
              </NavLink>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
