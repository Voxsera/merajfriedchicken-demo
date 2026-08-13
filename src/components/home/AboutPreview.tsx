import { ArrowRight, ShieldCheck, Flame } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../../data/products'
import { restaurant } from '../../data/restaurant'
import { Button } from '../ui/Button'

export function AboutPreview() {
  return (
    <section className="bg-[var(--color-cream)] px-4 py-16 md:px-6 md:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="grid grid-cols-2 gap-4">
          <img
            alt="Miraj Fried Chicken Spicy Wings"
            className="aspect-[3/4] rounded-2xl object-cover shadow-lg border border-black/10"
            loading="lazy"
            src={products[1]?.image || '/images/spicy-wings.jpg'}
          />
          <img
            alt="Miraj Fried Chicken Monster Burger"
            className="mt-8 aspect-[3/4] rounded-2xl object-cover shadow-lg border border-black/10"
            loading="lazy"
            src={products[2]?.image || '/images/chicken-burger.jpg'}
          />
        </div>

        <div>
          <p className="text-xs font-black uppercase text-[var(--color-red)] tracking-wider">About Miraj Fried Chicken</p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-[var(--color-near-black)] md:text-5xl">
            {restaurant.aboutTitle}
          </h2>
          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-black/70">
            {restaurant.aboutCopy}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-black/8 bg-white p-4 shadow-sm">
              <ShieldCheck className="h-6 w-6 text-[var(--color-red)]" />
              <p className="mt-2 text-sm font-black text-[var(--color-near-black)]">100% Halal Certified</p>
              <p className="text-xs text-black/60 mt-0.5">Fresh chicken sourced daily from trusted local suppliers.</p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white p-4 shadow-sm">
              <Flame className="h-6 w-6 text-amber-500" />
              <p className="mt-2 text-sm font-black text-[var(--color-near-black)]">Signature Spices</p>
              <p className="text-xs text-black/60 mt-0.5">Marinated in 11 authentic herbs and spices for max flavor.</p>
            </div>
          </div>

          <Button asChild className="mt-8" variant="red" size="lg">
            <Link to="/about">
              Read Our Story
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
