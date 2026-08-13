import { Camera, MapPin, MessageCircle, Phone, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contactChannels, navItems, restaurant } from '../../data/restaurant'
import { Logo } from '../brand/Logo'
import { Button } from '../ui/Button'

export function Footer() {
  const copyrightYear = new Date().getFullYear()

  return (
    <footer className="bg-[var(--color-near-black)] text-white border-t border-white/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.2fr_0.8fr_1fr] md:px-6 lg:px-8">
        <div>
          <Logo className="mb-5" />
          <p className="max-w-sm text-sm leading-relaxed text-white/70">
            {restaurant.tagline} Made fresh daily in Kishan Bagh, Hyderabad. Order hot fried chicken, burgers, wings, and combos online.
          </p>
          <Button asChild className="mt-6" size="md" variant="red">
            <Link to="/menu">
              <ShoppingBag className="h-4 w-4" />
              Order Online Now
            </Link>
          </Button>
        </div>

        <div>
          <h2 className="text-xs font-black uppercase text-[var(--color-gold)] tracking-wider">Quick Navigation</h2>
          <div className="mt-4 grid gap-2.5">
            {navItems.map((item) => (
              <Link className="text-sm font-bold text-white/70 transition hover:text-amber-400" key={item.href} to={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-black uppercase text-[var(--color-gold)] tracking-wider">Store Location & Contact</h2>
          <div className="mt-4 grid gap-3 text-sm text-white/70">
            <a className="flex items-start gap-3 hover:text-white transition" href={restaurant.mapUrl} target="_blank" rel="noreferrer">
              <MapPin className="h-4 w-4 text-[var(--color-gold)] shrink-0 mt-1" />
              <span>{restaurant.address}</span>
            </a>
            <a className="flex items-center gap-3 hover:text-white transition" href={contactChannels[1].href}>
              <Phone className="h-4 w-4 text-[var(--color-gold)] shrink-0" />
              <span>{restaurant.phone}</span>
            </a>
            <a className="flex items-center gap-3 hover:text-white transition" href={restaurant.social.instagram} target="_blank" rel="noreferrer">
              <Camera className="h-4 w-4 text-[var(--color-gold)] shrink-0" />
              <span>Instagram (@mirajfriedchicken)</span>
            </a>
            <a className="flex items-center gap-3 hover:text-white transition" href={restaurant.social.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4 text-[var(--color-gold)] shrink-0" />
              <span>WhatsApp Direct Order</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs font-bold uppercase text-white/50">
        © {copyrightYear} {restaurant.name} • All Rights Reserved. Kishan Bagh, Hyderabad.
      </div>
    </footer>
  )
}
