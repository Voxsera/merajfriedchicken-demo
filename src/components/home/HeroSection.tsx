import { ArrowRight, Flame, ShoppingBag, ShieldCheck, Clock, Utensils } from 'lucide-react'
import { Link } from 'react-router-dom'
import { restaurant } from '../../data/restaurant'
import { products } from '../../data/products'
import { Button } from '../ui/Button'

const heroImage = products[0]?.image || '/images/fried-chicken-hero.jpg'

export function HeroSection() {
  return (
    <section className="hero-glow relative overflow-hidden px-4 py-16 text-white md:px-6 md:py-24 lg:px-8">
      {/* Soft overlay gradient */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-cream)] to-transparent" />
      
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        
        {/* Left Copy & Actions */}
        <div className="relative z-10 lg:col-span-7 space-y-6">
          
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-1.5 text-xs font-black uppercase text-amber-300 backdrop-blur">
            <Flame className="h-4 w-4 text-red-500" />
            {restaurant.neighborhood}, {restaurant.city} • Express Hot Delivery
          </div>

          <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
            {restaurant.heroHeadline}
          </h1>

          <p className="max-w-2xl text-base md:text-xl leading-relaxed text-white/80 font-medium">
            {restaurant.heroCopy}
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="red" className="py-4 text-base shadow-xl">
              <Link to="/menu">
                <ShoppingBag className="h-5 w-5" />
                Order Online Now
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="py-4 text-base border-white/30 text-white hover:bg-white/10">
              <Link to="/menu">
                Explore Digital Menu
                <ArrowRight className="h-5 w-5 ml-1" />
              </Link>
            </Button>
          </div>

          {/* Key Value Badges */}
          <div className="pt-4 grid grid-cols-3 gap-3 max-w-lg">
            <div className="rounded-xl border border-white/12 bg-white/10 p-3 text-center backdrop-blur">
              <ShieldCheck className="h-5 w-5 text-amber-400 mx-auto mb-1" />
              <span className="text-xs font-black uppercase block text-white">100% Halal</span>
              <span className="text-[10px] text-amber-200/80 block">Fresh Chicken</span>
            </div>

            <div className="rounded-xl border border-white/12 bg-white/10 p-3 text-center backdrop-blur">
              <Clock className="h-5 w-5 text-amber-400 mx-auto mb-1" />
              <span className="text-xs font-black uppercase block text-white">Express Hot</span>
              <span className="text-[10px] text-amber-200/80 block">Fast Delivery</span>
            </div>

            <div className="rounded-xl border border-white/12 bg-white/10 p-3 text-center backdrop-blur">
              <Utensils className="h-5 w-5 text-amber-400 mx-auto mb-1" />
              <span className="text-xs font-black uppercase block text-white">Secret Blend</span>
              <span className="text-[10px] text-amber-200/80 block">11 Spices</span>
            </div>
          </div>

        </div>

        {/* Right Hero Image Card */}
        <div className="relative z-10 lg:col-span-5">
          <div className="subtle-float relative mx-auto max-w-md">
            <div className="absolute -inset-4 rounded-3xl bg-amber-500/25 blur-3xl" />
            
            <div className="relative overflow-hidden rounded-3xl border-2 border-amber-400/30 bg-[#140909] shadow-2xl">
              <img
                alt="Miraj Fried Chicken Signature Feast Bucket"
                className="aspect-[4/3] w-full object-cover"
                src={heroImage}
              />
              
              <div className="p-5 bg-gradient-to-t from-black via-black/90 to-transparent">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black uppercase text-amber-400 tracking-wider">
                      Signature Bestseller
                    </span>
                    <h3 className="text-xl font-black text-white">
                      Crispy Chicken Bucket
                    </h3>
                  </div>
                  <span className="rounded-xl bg-[var(--color-red)] px-3 py-1.5 text-base font-black text-white shadow">
                    ₹499
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
