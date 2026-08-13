import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Plus, Minus, ShoppingBag, Check } from 'lucide-react'
import { menuService } from '../services/menuService'
import type { Product, VariantOption, AddonOption } from '../types/menu'
import type { SelectedVariant, SelectedAddon } from '../types/cart'
import { useCart } from '../context/CartContext'
import { Button } from '../components/ui/Button'
import { StickyMobileCart } from '../components/cart/StickyMobileCart'

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState<SelectedVariant | undefined>()
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([])
  const [instructions, setInstructions] = useState('')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    async function fetchProduct() {
      if (!id) return
      setLoading(true)
      const found = await menuService.getProductById(id)
      setProduct(found)
      setLoading(false)

      if (found && found.variants && found.variants.length > 0) {
        const firstGroup = found.variants[0]
        const defaultOption = firstGroup.options.find((o) => o.isDefault) || firstGroup.options[0]
        if (defaultOption) {
          setSelectedVariant({
            groupId: firstGroup.id,
            groupName: firstGroup.name,
            optionId: defaultOption.id,
            optionName: defaultOption.name,
            price: defaultOption.price,
          })
        }
      }
    }

    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <main className="min-h-screen p-8 max-w-4xl mx-auto">
        <div className="h-96 rounded-2xl bg-gray-200 animate-pulse" />
      </main>
    )
  }

  if (!product) {
    return (
      <main className="min-h-screen py-16 text-center max-w-md mx-auto px-4">
        <h2 className="text-2xl font-black text-[var(--color-near-black)]">Product Not Found</h2>
        <p className="mt-2 text-sm text-black/60">
          The requested menu item does not exist or is currently unavailable.
        </p>
        <Button asChild className="mt-6" variant="red">
          <Link to="/menu">Back to Menu</Link>
        </Button>
      </main>
    )
  }

  const variantPrice = selectedVariant ? selectedVariant.price : 0
  const addonsPrice = selectedAddons.reduce((sum, a) => sum + a.price, 0)
  const unitPrice = Math.max(0, product.price + variantPrice + addonsPrice)
  const totalPrice = unitPrice * quantity

  const handleVariantSelect = (groupId: string, groupName: string, option: VariantOption) => {
    setSelectedVariant({
      groupId,
      groupName,
      optionId: option.id,
      optionName: option.name,
      price: option.price,
    })
  }

  const handleAddonToggle = (groupId: string, groupName: string, option: AddonOption) => {
    setSelectedAddons((prev) => {
      const exists = prev.some((a) => a.groupId === groupId && a.optionId === option.id)
      if (exists) {
        return prev.filter((a) => !(a.groupId === groupId && a.optionId === option.id))
      } else {
        return [
          ...prev,
          {
            groupId,
            groupName,
            optionId: option.id,
            optionName: option.name,
            price: option.price,
          },
        ]
      }
    })
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant, selectedAddons, instructions)
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      navigate('/menu')
    }, 600)
  }

  return (
    <main className="pb-24">
      <div className="mx-auto max-w-5xl px-4 py-8 md:px-6 lg:px-8">
        
        {/* Back Link */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-extrabold uppercase text-black/60 hover:text-[var(--color-red)] mb-6 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </button>

        <div className="grid gap-8 lg:grid-cols-2 bg-white rounded-3xl border border-black/8 p-6 md:p-8 shadow-xl">
          
          {/* Product Image */}
          <div className="relative aspect-[4/3] w-full rounded-2xl bg-[var(--color-near-black)] overflow-hidden shadow-inner">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {product.tags?.map((t) => (
                <span key={t} className="rounded-md bg-[var(--color-near-black)]/90 px-3 py-1 text-xs font-black uppercase text-amber-400">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Product Details & Selection Form */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-black uppercase text-[var(--color-red)] tracking-wider">
                {product.categoryId.replace('-', ' ')}
              </span>
              <h1 className="text-3xl font-black text-[var(--color-near-black)] md:text-4xl mt-1">
                {product.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-black/64">
                {product.description}
              </p>
              <div className="mt-4 text-2xl font-black text-[var(--color-red)]">
                Base Price: ₹{product.price}
              </div>
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-4">
                {product.variants.map((vGroup) => (
                  <div key={vGroup.id} className="rounded-2xl border border-black/8 bg-slate-50 p-4">
                    <h3 className="text-sm font-extrabold text-[var(--color-near-black)] uppercase mb-3">
                      {vGroup.name}
                    </h3>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {vGroup.options.map((opt) => {
                        const isSelected = selectedVariant?.optionId === opt.id
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleVariantSelect(vGroup.id, vGroup.name, opt)}
                            className={`flex items-center justify-between p-3 rounded-xl border text-left text-sm font-bold transition-all ${
                              isSelected
                                ? 'border-[var(--color-red)] bg-white text-[var(--color-red)] ring-2 ring-[var(--color-red)]/20'
                                : 'border-black/10 bg-white text-black/80 hover:border-black/25'
                            }`}
                          >
                            <span>{opt.name}</span>
                            <span className="text-xs font-black">
                              {opt.price > 0 ? `+₹${opt.price}` : opt.price < 0 ? `-₹${Math.abs(opt.price)}` : 'Included'}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Addons */}
            {product.addons && product.addons.length > 0 && (
              <div className="space-y-4">
                {product.addons.map((aGroup) => (
                  <div key={aGroup.id} className="rounded-2xl border border-black/8 bg-slate-50 p-4">
                    <h3 className="text-sm font-extrabold text-[var(--color-near-black)] uppercase mb-3">
                      {aGroup.name}
                    </h3>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {aGroup.options.map((opt) => {
                        const isSelected = selectedAddons.some(
                          (a) => a.groupId === aGroup.id && a.optionId === opt.id
                        )
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleAddonToggle(aGroup.id, aGroup.name, opt)}
                            className={`flex items-center justify-between p-3 rounded-xl border text-left text-sm font-bold transition-all ${
                              isSelected
                                ? 'border-amber-500 bg-amber-50 text-[var(--color-near-black)] ring-2 ring-amber-500/20'
                                : 'border-black/10 bg-white text-black/80 hover:border-black/25'
                            }`}
                          >
                            <span>{opt.name}</span>
                            <span className="text-xs font-black text-amber-700">+₹{opt.price}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Instructions */}
            <div>
              <label htmlFor="special-instructions" className="block text-xs font-black uppercase text-black/60 mb-2">
                Special Instructions
              </label>
              <textarea
                id="special-instructions"
                rows={2}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="e.g. Extra spicy powder, no mayo..."
                className="w-full rounded-xl border border-black/15 bg-slate-50 p-3 text-sm focus:border-[var(--color-red)] focus:outline-none"
              />
            </div>

            {/* Quantity and Action Button */}
            <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center rounded-xl border border-black/15 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="grid h-10 w-10 place-items-center rounded-lg bg-white text-black hover:bg-slate-200 transition"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-black text-lg">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="grid h-10 w-10 place-items-center rounded-lg bg-white text-black hover:bg-slate-200 transition"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                className="w-full sm:w-auto justify-between py-3.5 px-6 text-base"
                variant="red"
              >
                <span className="flex items-center gap-2">
                  {added ? <Check className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
                  {added ? 'Added to Cart!' : 'Add to Order'}
                </span>
                <span className="font-black text-xl ml-4 bg-black/20 px-3 py-1 rounded-lg">
                  ₹{totalPrice}
                </span>
              </Button>
            </div>

          </div>

        </div>
      </div>

      <StickyMobileCart />
    </main>
  )
}
