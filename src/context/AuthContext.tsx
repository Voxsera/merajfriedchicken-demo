import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase/client'

type AdminUser = {
  id: string
  email: string
  fullName: string
  role: 'admin' | 'owner' | 'staff'
}

type AuthContextType = {
  user: AdminUser | null
  loading: boolean
  login: (email: string, pass: string) => Promise<{ error?: string }>
  logout: () => Promise<void>
  isAuthenticated: boolean
}

const AUTH_STORAGE_KEY = 'mfc_admin_session_v1'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function checkSession() {
      if (isSupabaseConfigured) {
        try {
          const { data: { session } } = await supabase.auth.getSession()
          if (session?.user) {
            setUser({
              id: session.user.id,
              email: session.user.email || 'admin@miraj.com',
              fullName: session.user.user_metadata?.full_name || 'Restaurant Manager',
              role: 'admin',
            })
          }
        } catch (err) {
          console.error('Supabase session check error:', err)
        }
      }
      setLoading(false)
    }

    checkSession()

    if (isSupabaseConfigured) {
      const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          const adminUser: AdminUser = {
            id: session.user.id,
            email: session.user.email || 'admin@miraj.com',
            fullName: session.user.user_metadata?.full_name || 'Restaurant Manager',
            role: 'admin',
          }
          setUser(adminUser)
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(adminUser))
        } else {
          setUser(null)
          localStorage.removeItem(AUTH_STORAGE_KEY)
        }
      })

      return () => {
        authListener.subscription.unsubscribe()
      }
    }
  }, [])

  const login = async (email: string, pass: string): Promise<{ error?: string }> => {
    if (isSupabaseConfigured) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: pass,
      })
      if (error) return { error: error.message }
      return {}
    }

    // Fallback mode for local development
    if (email.toLowerCase() === 'admin@miraj.com' && pass === 'miraj123') {
      const demoUser: AdminUser = {
        id: 'admin_usr_001',
        email: 'admin@miraj.com',
        fullName: 'Miraj Restaurant Manager',
        role: 'admin',
      }
      setUser(demoUser)
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(demoUser))
      return {}
    }

    // Also allow any valid non-empty login in demo mode for test convenience
    if (email && pass.length >= 6) {
      const demoUser: AdminUser = {
        id: 'admin_usr_' + Math.random().toString(36).slice(2, 7),
        email,
        fullName: email.split('@')[0] || 'Manager',
        role: 'admin',
      }
      setUser(demoUser)
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(demoUser))
      return {}
    }

    return { error: 'Invalid admin credentials. Use admin@miraj.com / miraj123' }
  }

  const logout = async (): Promise<void> => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut()
    }
    setUser(null)
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
