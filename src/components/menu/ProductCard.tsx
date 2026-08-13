import React from 'react'
import { Plus, ShoppingBag, Flame, Award, AlertCircle } from 'lucide-react'
import type { Product } from '../../types/menu'
import { Button } from '../ui/Button'
import { useCart } from '../../context/CartContext'

type ProductCardProps = {
  product: Product
  onSelectProduct: (product: Product) => void
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelectProduct }) => {
  const { addToCart, items } = useCart()

  const inCartCount = items
    .filter((item) => item.productId === product.id)
    .reduce((sum, item) => sum + item.quantity, 0)

  const isAvailable = product.available !== false

  const handleCardClick = () => {
    if (!isAvailable) return
    onSelectProduct(product)
  }

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!isAvailable) return
    if ((product.variants && product.variants.length > 0) || (product.addons && product.addons.length > 0)) {
      onSelectProduct(product)
    } else {
      addToCart(product, 1)
    }
  }

  return (
    <article
      onClick={handleCardClick}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        isAvailable
          ? 'cursor-pointer border-black/8 shadow-[0_12px_36px_rgba(20,9,9,0.06)] hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(20,9,9,0.15)]'
          : 'cursor-not-allowed border-red-200/80 bg-slate-50/80 opacity-85 shadow-none'
      }`}
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-near-black)]">
        <img
          alt={product.name}
          className={`h-full w-full object-cover transition-transform duration-500 ${
            isAvailable ? 'group-hover:scale-108' : 'grayscale-[40%]'
          }`}
          loading="lazy"
          src={product.image}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Badge Tags */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {!isAvailable ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-red-600 px-2.5 py-1 text-[11px] font-black uppercase text-white shadow-md">
              <AlertCircle className="h-3.5 w-3.5" />
              Currently Unavailable
            </span>
          ) : (
            product.tags &&
            product.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-md bg-[var(--color-near-black)]/90 px-2.5 py-1 text-[10px] font-black uppercase text-amber-400 backdrop-blur"
              >
                {tag.toLowerCase().includes('spicy') && <Flame className="h-3 w-3 text-red-500" />}
                {tag.toLowerCase().includes('best') && <Award className="h-3 w-3 text-amber-400" />}
                {tag}
              </span>
            ))
          )}
        </div>

        {/* Quantity Badge in Cart */}
        {inCartCount > 0 && isAvailable && (
          <span className="absolute right-3 top-3 grid h-7 min-w-7 place-items-center rounded-full bg-[var(--color-red)] px-2 text-xs font-black text-white shadow-lg">
            {inCartCount} in cart
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className={`text-lg font-black leading-snug transition-colors ${
              isAvailable ? 'text-[var(--color-near-black)] group-hover:text-[var(--color-red)]' : 'text-slate-500 line-through'
            }`}>
              {product.name}
            </h3>
            <p className={`shrink-0 rounded-lg px-2.5 py-1 text-base font-black ${
              isAvailable ? 'bg-amber-500/10 text-[var(--color-red)]' : 'bg-slate-200 text-slate-400'
            }`}>
              ₹{product.price}
            </p>
          </div>

          <p className="mt-2.5 text-xs md:text-sm leading-relaxed text-black/60 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Action Button */}
        <div className="mt-5">
          {isAvailable ? (
            <Button
              type="button"
              onClick={handleQuickAdd}
              className="w-full justify-center gap-2 font-black py-2.5 text-sm"
              variant="red"
            >
              <Plus className="h-4 w-4" />
              {(product.variants && product.variants.length > 0) || (product.addons && product.addons.length > 0)
                ? 'Customize & Add'
                : 'Add to Order'}
              <ShoppingBag className="h-4 w-4 ml-1 opacity-80" />
            </Button>
          ) : (
            <button
              disabled
              className="w-full rounded-xl bg-slate-200 py-2.5 text-xs font-black uppercase text-slate-500 cursor-not-allowed border border-slate-300"
            >
              Currently Unavailable
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
