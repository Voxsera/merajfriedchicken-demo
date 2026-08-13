import { Link } from 'react-router-dom'
import logoImg from '../../assets/logo.png'
import { branding } from '../../data/branding'
import { cn } from '../../lib/utils'

type LogoProps = {
  className?: string
  compact?: boolean
  lightBackground?: boolean
}

export function Logo({ className, compact = false, lightBackground = false }: LogoProps) {
  return (
    <Link className={cn('inline-flex items-center gap-3 group', className)} to="/" aria-label="Miraj Fried Chicken home">
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--color-near-black)] p-1 border border-amber-500/30 shadow-[0_4px_20px_rgba(242,107,33,0.25)] transition-transform duration-300 group-hover:scale-105">
        <img
          src={logoImg}
          alt="Miraj Fried Chicken Logo"
          className="h-full w-full object-contain"
        />
      </div>
      {!compact && (
        <span className="leading-tight">
          <span className={cn(
            'block text-lg font-black tracking-tight uppercase transition-colors md:text-xl',
            lightBackground ? 'text-[var(--color-near-black)]' : 'text-white'
          )}>
            {branding.logo.name}
          </span>
          <span className={cn(
            'block text-[11px] font-extrabold uppercase tracking-wider',
            lightBackground ? 'text-black/60' : 'text-amber-400/90'
          )}>
            {branding.logo.location}
          </span>
        </span>
      )}
    </Link>
  )
}

