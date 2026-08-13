import React, { useState, useEffect } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  Users,
  BarChart3,
  QrCode,
  Settings,
  LogOut,
  Bell,
  ExternalLink,
  Menu as MenuIcon,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { orderService } from '../../services/orderService'
import logoImg from '../../assets/logo.png'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/orders', label: 'Orders CRM', icon: ShoppingBag },
  { href: '/admin/menu', label: 'Menu Management', icon: UtensilsCrossed },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/admin/qr', label: 'QR Ordering', icon: QrCode },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

export const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [pendingCount, setPendingCount] = useState(0)

  useEffect(() => {
    const updatePending = async () => {
      const orders = await orderService.getAllOrders()
      const pending = orders.filter((o) => o.status === 'PENDING' || o.status === 'received').length
      setPendingCount(pending)
    }

    updatePending()
    const unsubscribe = orderService.subscribeToOrders(() => {
      updatePending()
    })

    return () => {
      unsubscribe()
    }
  }, [])

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0d0707] text-slate-100 font-sans">
      
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-white/10 bg-[#140909] p-4 justify-between">
        <div className="space-y-6">
          
          {/* Brand Logo Header */}
          <div className="flex items-center gap-3 px-2 py-2 border-b border-white/10 pb-4">
            <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-amber-500 to-red-700 p-1 shadow-lg flex items-center justify-center">
              <img src={logoImg} alt="Miraj Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-white uppercase leading-none">
                Miraj CRM
              </h1>
              <span className="text-[10px] font-extrabold uppercase text-amber-400 tracking-wider">
                Restaurant SaaS
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.exact}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3.5 py-3 text-xs font-black uppercase tracking-wider transition ${
                      isActive
                        ? 'bg-[var(--color-red)] text-white shadow-lg shadow-red-900/30'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.href === '/admin/orders' && pendingCount > 0 && (
                    <span className="grid h-5 min-w-5 place-items-center rounded-full bg-amber-500 px-1.5 text-[10px] font-black text-black animate-pulse">
                      {pendingCount}
                    </span>
                  )}
                </NavLink>
              )
            })}
          </nav>

        </div>

        {/* User Info & Footer Actions */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-3 px-2">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-amber-500/20 text-amber-400 font-black text-sm">
              {user?.fullName.charAt(0) || 'A'}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-black text-white truncate">{user?.fullName}</p>
              <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <a
              href="/menu"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2 py-2 text-[11px] font-bold text-slate-300 hover:bg-white/10 hover:text-white transition"
              title="Open Customer Menu"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Store Front
            </a>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-2 py-2 text-[11px] font-bold text-red-400 hover:bg-red-500/20 transition"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Navbar Header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#140909]/90 px-4 md:px-6 backdrop-blur">
          
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400/90 hidden sm:block">
              Kishan Bagh Branch • Live CRM
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Live pending order alert badge */}
            <button
              onClick={() => navigate('/admin/orders')}
              className="relative flex items-center gap-2 rounded-xl bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 text-xs font-black text-amber-400 hover:bg-amber-500/20 transition"
            >
              <Bell className="h-4 w-4 text-amber-400" />
              <span className="hidden sm:inline">Pending Orders</span>
              <span className="grid h-5 w-5 place-items-center rounded-full bg-amber-500 text-[10px] font-black text-black">
                {pendingCount}
              </span>
            </button>

            <a
              href="/menu"
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-black uppercase text-slate-200 hover:bg-white/15 transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Customer View
            </a>
          </div>

        </header>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-b border-white/10 bg-[#140909] px-4 py-3 space-y-1 animate-in slide-in-from-top duration-200">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.exact}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-black uppercase transition ${
                      isActive ? 'bg-[var(--color-red)] text-white' : 'text-slate-300 hover:bg-white/5'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.href === '/admin/orders' && pendingCount > 0 && (
                    <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-black text-black">
                      {pendingCount}
                    </span>
                  )}
                </NavLink>
              )
            })}
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-red-500/20 px-3 py-2 text-xs font-black uppercase text-red-400 mt-2"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        )}

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto bg-[#0d0707] p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  )
}
