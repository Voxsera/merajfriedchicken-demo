import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import logoImg from '../../assets/logo.png'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isAuthenticated } = useAuth()

  const [email, setEmail] = useState('admin@miraj.com')
  const [password, setPassword] = useState('miraj123')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const from = (location.state as { from?: { pathname?: string } })?.from?.pathname || '/admin'

  if (isAuthenticated) {
    navigate(from, { replace: true })
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const res = await login(email, password)
    if (res.error) {
      setError(res.error)
      setLoading(false)
    } else {
      navigate(from, { replace: true })
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-[#0d0707] px-4 py-12 font-sans text-slate-100">
      
      <div className="w-full max-w-md space-y-8 rounded-3xl border border-white/10 bg-[#140909] p-8 shadow-[0_24px_80px_rgba(143,21,27,0.3)]">
        
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-red-700 p-2 shadow-lg border border-amber-400/30">
            <img src={logoImg} alt="Miraj Logo" className="h-full w-full object-contain" />
          </div>
          <div>
            <h1 className="text-2xl font-black uppercase text-white tracking-tight">
              Restaurant Admin CRM
            </h1>
            <p className="text-xs text-amber-400/90 font-bold uppercase tracking-wider mt-1">
              Miraj Fried Chicken • Kishan Bagh
            </p>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center text-xs font-extrabold text-red-400">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div>
            <label htmlFor="admin-email" className="block text-xs font-black uppercase text-slate-400 mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@miraj.com"
                className="w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-black uppercase text-slate-400 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-red)] to-red-700 py-3.5 text-sm font-black uppercase text-white shadow-lg hover:brightness-110 transition active:scale-[0.99]"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Quick Demo Login Preset Helper */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-amber-400">
            <ShieldCheck className="h-4 w-4" />
            <span>Admin Demo Quick Login</span>
          </div>
          <p className="text-slate-400 text-[11px]">
            Email: <code className="text-amber-300">admin@miraj.com</code> | Password: <code className="text-amber-300">miraj123</code>
          </p>
          <button
            type="button"
            onClick={() => {
              setEmail('admin@miraj.com')
              setPassword('miraj123')
            }}
            className="text-[11px] font-black uppercase text-amber-400 hover:underline"
          >
            Use Demo Credentials
          </button>
        </div>

      </div>

    </div>
  )
}
