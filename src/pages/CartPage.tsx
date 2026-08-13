import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, Edit3, ArrowRight, ShoppingBag, Utensils, Bike, Store } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { PageHeader } from '../components/common/PageHeader'
import { Button } from '../components/ui/Button'
import { ProductDetailModal } from '../components/menu/ProductDetailModal'
import type { CartItem } from '../types/cart'

export function CartPage() {
  const navigate = useNavigate()
  const { items, removeFromCart, updateQuantity, clearCart, orderType, setOrderType, summary } = useCart()

  const [editingCartItem, setEditingCartItem] = useState<CartItem | null>(null)

  if (items.length === 0) {
    return (
      <main className="min-h-[70vh] flex flex-col justify-between">
        <div>
          <PageHeader
            eyebrow="Your Order"
            title="Shopping Cart"
            copy="Review your delicious selections before checking out."
          />
          <div className="mx-auto max-w-lg px-4 py-16 text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-amber-100 text-amber-600 mb-6">
              <ShoppingBag className="h-10 w-10" />
            </div>
            <h2 className="text-2xl font-black text-[var(--color-near-black)]">Your cart is currently empty</h2>
            <p className="mt-2 text-sm text-black/60 leading-relaxed">
              Looks like you haven't added any delicious fried chicken or burgers to your order yet!
            </p>
            <Button asChild className="mt-8 px-8 py-3 text-base" variant="red">
              <Link to="/menu">
                <ShoppingBag className="h-5 w-5" />
                Browse Our Menu
              </Link>
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="pb-24">
      <PageHeader
        eyebrow="Your Order"
        title="Review Your Cart"
        copy="Double check your items, add special notes, and select your dining preference."
      />

      <section className="px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-12">
          
          {/* Cart Items List Column */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Header Bar */}
            <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-black/8 shadow-sm">
              <h2 className="font-black text-lg text-[var(--color-near-black)] flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[var(--color-red)]" />
                Order Items ({summary.itemCount})
              </h2>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-extrabold text-red-600 hover:text-red-800 uppercase"
              >
                Clear Cart
              </button>
            </div>

            {/* List of Cart Items */}
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 md:p-5 rounded-2xl bg-white border border-black/8 shadow-sm transition hover:shadow-md"
                >
                  {/* Product Image & Info */}
                  <div className="flex items-start gap-4 flex-1">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover border border-black/10 bg-slate-100"
                    />
                    <div className="space-y-1">
                      <h3 className="font-black text-base text-[var(--color-near-black)]">
                        {item.product.name}
                      </h3>
                      
                      {/* Variant tag */}
                      {item.selectedVariant && (
                        <div className="text-xs font-bold text-black/70 bg-slate-100 px-2 py-0.5 rounded inline-block">
                          {item.selectedVariant.groupName}: {item.selectedVariant.optionName}
                        </div>
                      )}

                      {/* Add-ons list */}
                      {item.selectedAddons && item.selectedAddons.length > 0 && (
                        <div className="text-xs text-black/60 flex flex-wrap gap-1">
                          <span className="font-bold">Addons:</span>
                          {item.selectedAddons.map((a) => (
                            <span key={a.optionId} className="bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded">
                              +{a.optionName} (+₹{a.price})
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Special instructions */}
                      {item.specialInstructions && (
                        <p className="text-xs italic text-black/50">
                          Note: "{item.specialInstructions}"
                        </p>
                      )}

                      <div className="text-sm font-extrabold text-[var(--color-red)]">
                        Unit: ₹{item.unitPrice}
                      </div>
                    </div>
                  </div>

                  {/* Quantity Controls & Edit / Remove */}
                  <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-black/8">
                    
                    {/* Quantity Picker */}
                    <div className="flex items-center rounded-xl border border-black/15 bg-slate-50 p-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="grid h-8 w-8 place-items-center rounded-lg bg-white text-black hover:bg-slate-200 transition"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center font-black text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="grid h-8 w-8 place-items-center rounded-lg bg-white text-black hover:bg-slate-200 transition"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Total item price */}
                    <div className="text-right min-w-[70px]">
                      <div className="text-base font-black text-[var(--color-near-black)]">
                        ₹{item.totalPrice}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setEditingCartItem(item)}
                        className="grid h-9 w-9 place-items-center rounded-lg text-black/60 hover:bg-slate-100 hover:text-black transition"
                        title="Edit item options"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="grid h-9 w-9 place-items-center rounded-lg text-red-500 hover:bg-red-50 transition"
                        title="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Back to menu link */}
            <div className="pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 text-xs font-black uppercase text-[var(--color-red)] hover:underline"
              >
                + Add More Delicious Items
              </Link>
            </div>
          </div>

          {/* Order Summary Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Order Type Selector */}
            <div className="bg-white p-5 rounded-2xl border border-black/8 shadow-sm space-y-3">
              <h3 className="font-extrabold text-sm uppercase text-black/70">Select Order Type</h3>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setOrderType('delivery')}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition ${
                    orderType === 'delivery'
                      ? 'border-[var(--color-red)] bg-red-50/60 text-[var(--color-red)] ring-2 ring-[var(--color-red)]/20 font-black'
                      : 'border-black/10 bg-slate-50 text-black/70 hover:border-black/20'
                  }`}
                >
                  <Bike className="h-5 w-5 mb-1" />
                  <span className="text-xs uppercase">Delivery</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('takeaway')}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition ${
                    orderType === 'takeaway'
                      ? 'border-[var(--color-red)] bg-red-50/60 text-[var(--color-red)] ring-2 ring-[var(--color-red)]/20 font-black'
                      : 'border-black/10 bg-slate-50 text-black/70 hover:border-black/20'
                  }`}
                >
                  <Store className="h-5 w-5 mb-1" />
                  <span className="text-xs uppercase">Takeaway</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('dine-in')}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition ${
                    orderType === 'dine-in'
                      ? 'border-[var(--color-red)] bg-red-50/60 text-[var(--color-red)] ring-2 ring-[var(--color-red)]/20 font-black'
                      : 'border-black/10 bg-slate-50 text-black/70 hover:border-black/20'
                  }`}
                >
                  <Utensils className="h-5 w-5 mb-1" />
                  <span className="text-xs uppercase">Dine-in</span>
                </button>
              </div>
            </div>

            {/* Bill Summary Breakdown */}
            <div className="bg-white p-6 rounded-2xl border border-black/8 shadow-sm space-y-4">
              <h3 className="font-black text-lg text-[var(--color-near-black)] border-b border-black/10 pb-3">
                Bill Details
              </h3>

              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between text-black/70">
                  <span>Item Subtotal</span>
                  <span className="font-bold text-black">₹{summary.subtotal}</span>
                </div>

                <div className="flex items-center justify-between text-black/70">
                  <span>Taxes & GST (5%)</span>
                  <span className="font-bold text-black">₹{summary.tax}</span>
                </div>

                <div className="flex items-center justify-between text-black/70">
                  <span>Packaging Charges</span>
                  <span className="font-bold text-black">₹{summary.packagingFee}</span>
                </div>

                {orderType === 'delivery' && (
                  <div className="flex items-center justify-between text-black/70">
                    <span>Delivery Fee</span>
                    <span className="font-bold text-black">₹{summary.deliveryFee}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-black/10 pt-4 flex items-center justify-between text-lg font-black text-[var(--color-near-black)]">
                <span>To Pay</span>
                <span className="text-2xl text-[var(--color-red)]">₹{summary.total}</span>
              </div>

              <Button
                onClick={() => navigate('/checkout')}
                className="w-full justify-center gap-2 py-4 text-base mt-4"
                variant="red"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-5 w-5" />
              </Button>

              <p className="text-center text-[11px] text-black/50">
                Safe & instant order dispatch • No account required
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Edit Item Modal */}
      {editingCartItem && (
        <ProductDetailModal
          product={editingCartItem.product}
          existingCartItem={editingCartItem}
          isOpen={!!editingCartItem}
          onClose={() => setEditingCartItem(null)}
        />
      )}
    </main>
  )
}
