import React, { useState, useEffect } from 'react'
import { X, Plus, Minus, ShoppingBag, Check } from 'lucide-react'
import type { Product, VariantOption, AddonOption, VariantGroup, AddonGroup } from '../../types/menu'
import type { SelectedVariant, SelectedAddon, CartItem } from '../../types/cart'
import { Button } from '../ui/Button'
import { useCart } from '../../context/CartContext'

type ProductDetailModalProps = {
  product: Product | null
  existingCartItem?: CartItem | null
  isOpen: boolean
  onClose: () => void
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  existingCartItem,
  isOpen,
  onClose,
}) => {
  const { addToCart, editCartItem } = useCart()

  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState<SelectedVariant | undefined>()
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([])
  const [instructions, setInstructions] = useState('')
  const [addedAnimation, setAddedAnimation] = useState(false)

  useEffect(() => {
    if (!product) return

    if (existingCartItem) {
      setQuantity(existingCartItem.quantity)
      setSelectedVariant(existingCartItem.selectedVariant)
      setSelectedAddons(existingCartItem.selectedAddons || [])
      setInstructions(existingCartItem.specialInstructions || '')
    } else {
      setQuantity(1)
      setInstructions('')

      if (product.variants && product.variants.length > 0) {
        const firstGroup = product.variants[0]
        const defaultOption =
          firstGroup.options.find((o: VariantOption) => o.isDefault) || firstGroup.options[0]
        if (defaultOption) {
          setSelectedVariant({
            groupId: firstGroup.id,
            groupName: firstGroup.name,
            optionId: defaultOption.id,
            optionName: defaultOption.name,
            price: defaultOption.price,
          })
        }
      } else {
        setSelectedVariant(undefined)
      }

      setSelectedAddons([])
    }
  }, [product, existingCartItem, isOpen])

  if (!isOpen || !product) return null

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
    if (existingCartItem) {
      editCartItem(
        existingCartItem.cartItemId,
        quantity,
        selectedVariant,
        selectedAddons,
        instructions
      )
    } else {
      addToCart(product, quantity, selectedVariant, selectedAddons, instructions)
    }

    setAddedAnimation(true)
    setTimeout(() => {
      setAddedAnimation(false)
      onClose()
    }, 400)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl flex flex-col border border-amber-500/20">
        
        {/* Header Image Bar */}
        <div className="relative aspect-[16/9] w-full bg-[var(--color-near-black)] overflow-hidden shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <button
            onClick={onClose}
            aria-label="Close product modal"
            className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="inline-block rounded-md bg-[var(--color-gold)] px-2.5 py-0.5 text-xs font-black uppercase text-[var(--color-near-black)] mb-1">
              {product.categoryId.replace('-', ' ')}
            </span>
            <h2 className="text-2xl font-black md:text-3xl">{product.name}</h2>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <p className="text-sm md:text-base leading-relaxed text-black/70">
            {product.description}
          </p>

          {/* Variants Section */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-4">
              {product.variants.map((variantGroup: VariantGroup) => (
                <div key={variantGroup.id} className="rounded-xl border border-black/8 bg-[var(--color-cream)]/50 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-extrabold text-base text-[var(--color-near-black)]">
                      {variantGroup.name}
                    </h3>
                    {variantGroup.required && (
                      <span className="text-xs font-bold text-[var(--color-red)] uppercase bg-red-100 px-2 py-0.5 rounded">
                        Required
                      </span>
                    )}
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {variantGroup.options.map((option: VariantOption) => {
                      const isSelected = selectedVariant?.optionId === option.id
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleVariantSelect(variantGroup.id, variantGroup.name, option)}
                          className={`flex items-center justify-between p-3 rounded-lg border text-left text-sm font-bold transition-all ${
                            isSelected
                              ? 'border-[var(--color-red)] bg-white text-[var(--color-red)] shadow-sm ring-1 ring-[var(--color-red)]'
                              : 'border-black/10 bg-white text-black/80 hover:border-black/25'
                          }`}
                        >
                          <span>{option.name}</span>
                          <span className="text-xs font-black">
                            {option.price > 0 ? `+₹${option.price}` : option.price < 0 ? `-₹${Math.abs(option.price)}` : 'Included'}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Add-ons Section */}
          {product.addons && product.addons.length > 0 && (
            <div className="space-y-4">
              {product.addons.map((addonGroup: AddonGroup) => (
                <div key={addonGroup.id} className="rounded-xl border border-black/8 bg-[var(--color-cream)]/50 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-extrabold text-base text-[var(--color-near-black)]">
                      {addonGroup.name}
                    </h3>
                    <span className="text-xs text-black/50">Optional add-ons</span>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {addonGroup.options.map((option: AddonOption) => {
                      const isSelected = selectedAddons.some(
                        (a) => a.groupId === addonGroup.id && a.optionId === option.id
                      )
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleAddonToggle(addonGroup.id, addonGroup.name, option)}
                          className={`flex items-center justify-between p-3 rounded-lg border text-left text-sm font-bold transition-all ${
                            isSelected
                              ? 'border-amber-500 bg-amber-50 text-[var(--color-near-black)] shadow-sm ring-1 ring-amber-500'
                              : 'border-black/10 bg-white text-black/80 hover:border-black/25'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`h-4 w-4 rounded flex items-center justify-center border ${
                              isSelected ? 'bg-amber-500 border-amber-500 text-white' : 'border-black/30'
                            }`}>
                              {isSelected && <Check className="h-3 w-3" />}
                            </div>
                            <span>{option.name}</span>
                          </div>
                          <span className="text-xs font-black text-amber-700">+₹{option.price}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Special Instructions Input */}
          <div>
            <label htmlFor="modal-special-instructions" className="block text-xs font-extrabold uppercase text-black/70 mb-2">
              Special Instructions
            </label>
            <textarea
              id="modal-special-instructions"
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g. Make it extra crispy, less spicy, sauce on the side..."
              className="w-full rounded-lg border border-black/15 bg-white p-3 text-sm focus:border-[var(--color-red)] focus:outline-none focus:ring-1 focus:ring-[var(--color-red)]"
            />
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="border-t border-black/10 bg-white p-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          {/* Quantity Selector */}
          <div className="flex items-center justify-between w-full sm:w-auto gap-4">
            <span className="text-xs font-black uppercase text-black/60 sm:hidden">Quantity:</span>
            <div className="flex items-center rounded-lg border border-black/15 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="grid h-9 w-9 place-items-center rounded bg-white text-black/80 hover:bg-slate-200 transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-black text-base">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="grid h-9 w-9 place-items-center rounded bg-white text-black/80 hover:bg-slate-200 transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Add to Cart Button with Price */}
          {product.available !== false ? (
            <Button
              onClick={handleAddToCart}
              className="w-full sm:w-auto sm:min-w-[240px] justify-between text-base py-3"
              variant="red"
            >
              <span className="flex items-center gap-2">
                {addedAnimation ? <Check className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
                {existingCartItem ? 'Update Cart' : 'Add to Cart'}
              </span>
              <span className="font-black text-lg bg-black/20 px-3 py-1 rounded-md">
                ₹{totalPrice}
              </span>
            </Button>
          ) : (
            <button
              disabled
              className="w-full sm:w-auto sm:min-w-[240px] rounded-xl bg-slate-200 py-3 text-sm font-black uppercase text-slate-500 cursor-not-allowed border border-slate-300"
            >
              Currently Unavailable
            </button>
          )}
        </div>

      </div>
    </div>
  )
}
