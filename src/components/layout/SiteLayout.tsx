import { Outlet } from 'react-router-dom'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function SiteLayout() {
  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}
