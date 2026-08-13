import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle, ShieldCheck, Utensils, Bike, Store, Flame } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { PageHeader } from '../components/common/PageHeader'
import { Button } from '../components/ui/Button'
import { orderService } from '../services/orderService'

export function CheckoutPage() {
  const navigate = useNavigate()
  const { items, orderType, setOrderType, summary, clearCart } = useCart()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [tableNumber, setTableNumber] = useState('')
  const [address, setAddress] = useState('')
  const [landmark, setLandmark] = useState('')
  const [takeawayNotes, setTakeawayNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  if (items.length === 0) {
    return (
      <main className="min-h-[70vh] py-16 text-center max-w-md mx-auto px-4">
        <h2 className="text-2xl font-black text-[var(--color-near-black)]">Your cart is empty</h2>
        <p className="mt-2 text-sm text-black/60">
          Please add items to your cart before proceeding to checkout.
        </p>
        <Button asChild className="mt-6" variant="red">
          <Link to="/menu">Go to Menu</Link>
        </Button>
      </main>
    )
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (!name.trim()) {
      setErrorMsg('Please enter your name.')
      return
    }

    if (!phone.trim() || phone.trim().length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.')
      return
    }

    if (orderType === 'dine-in' && !tableNumber.trim()) {
      setErrorMsg('Please enter your table number.')
      return
    }

    if (orderType === 'delivery' && !address.trim()) {
      setErrorMsg('Please enter your complete delivery address.')
      return
    }

    setSubmitting(true)

    try {
      const createdOrder = await orderService.createOrder({
        customer: {
          name: name.trim(),
          phone: phone.trim(),
        },
        orderType,
        tableNumber: orderType === 'dine-in' ? tableNumber.trim() : undefined,
        deliveryAddress: orderType === 'delivery' ? address.trim() : undefined,
        landmark: orderType === 'delivery' ? landmark.trim() : undefined,
        takeawayNotes: orderType === 'takeaway' ? takeawayNotes.trim() : undefined,
        items,
      })

      clearCart()
      navigate(`/order/${createdOrder.id}`)
    } catch (err) {
      console.error('Order creation failed:', err)
      setErrorMsg('Failed to place order. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <main className="pb-24">
      <PageHeader
        eyebrow="Express Checkout"
        title="Place Your Order"
        copy="Fast & easy ordering. No account registration required."
      />

      <section className="px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          
          <button
            onClick={() => navigate('/cart')}
            className="inline-flex items-center gap-2 text-xs font-black uppercase text-black/60 hover:text-[var(--color-red)] mb-6 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Cart
          </button>

          <form onSubmit={handleSubmitOrder} className="grid gap-8 lg:grid-cols-12">
            
            {/* Form Fields Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Error Box */}
              {errorMsg && (
                <div className="p-4 rounded-xl bg-red-100 border border-red-300 text-red-800 text-sm font-bold animate-in fade-in">
                  {errorMsg}
                </div>
              )}

              {/* Step 1: Customer Details */}
              <div className="bg-white p-6 rounded-2xl border border-black/8 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b border-black/10 pb-3">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--color-red)] text-white text-xs font-black">
                    1
                  </span>
                  <h2 className="font-black text-lg text-[var(--color-near-black)]">
                    Contact Information
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="customer-name" className="block text-xs font-extrabold uppercase text-black/70 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Mohammed Shareef"
                      className="w-full rounded-xl border border-black/15 bg-slate-50 p-3 text-sm focus:border-[var(--color-red)] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="customer-phone" className="block text-xs font-extrabold uppercase text-black/70 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="w-full rounded-xl border border-black/15 bg-slate-50 p-3 text-sm focus:border-[var(--color-red)] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Order Type & Specific Details */}
              <div className="bg-white p-6 rounded-2xl border border-black/8 shadow-sm space-y-5">
                <div className="flex items-center gap-2 border-b border-black/10 pb-3">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--color-red)] text-white text-xs font-black">
                    2
                  </span>
                  <h2 className="font-black text-lg text-[var(--color-near-black)]">
                    Dining / Delivery Preference
                  </h2>
                </div>

                {/* Order Type Toggle */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition ${
                      orderType === 'delivery'
                        ? 'border-[var(--color-red)] bg-red-50 text-[var(--color-red)] ring-2 ring-[var(--color-red)]/20 font-black'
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
                        ? 'border-[var(--color-red)] bg-red-50 text-[var(--color-red)] ring-2 ring-[var(--color-red)]/20 font-black'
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
                        ? 'border-[var(--color-red)] bg-red-50 text-[var(--color-red)] ring-2 ring-[var(--color-red)]/20 font-black'
                        : 'border-black/10 bg-slate-50 text-black/70 hover:border-black/20'
                    }`}
                  >
                    <Utensils className="h-5 w-5 mb-1" />
                    <span className="text-xs uppercase">Dine-in</span>
                  </button>
                </div>

                {/* Conditional Fields */}
                {orderType === 'dine-in' && (
                  <div className="pt-2 animate-in fade-in">
                    <label htmlFor="table-number" className="block text-xs font-extrabold uppercase text-black/70 mb-1.5">
                      Table Number *
                    </label>
                    <input
                      id="table-number"
                      type="text"
                      required
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      placeholder="e.g. Table 04"
                      className="w-full rounded-xl border border-black/15 bg-slate-50 p-3 text-sm focus:border-[var(--color-red)] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                {orderType === 'delivery' && (
                  <div className="space-y-4 pt-2 animate-in fade-in">
                    <div>
                      <label htmlFor="delivery-address" className="block text-xs font-extrabold uppercase text-black/70 mb-1.5">
                        Delivery Address *
                      </label>
                      <textarea
                        id="delivery-address"
                        rows={3}
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House / Flat No., Street, Area (e.g. Near Masjid, Kishan Bagh, Hyderabad)"
                        className="w-full rounded-xl border border-black/15 bg-slate-50 p-3 text-sm focus:border-[var(--color-red)] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="delivery-landmark" className="block text-xs font-extrabold uppercase text-black/70 mb-1.5">
                        Nearby Landmark (Optional)
                      </label>
                      <input
                        id="delivery-landmark"
                        type="text"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        placeholder="e.g. Opposite Main Water Tank"
                        className="w-full rounded-xl border border-black/15 bg-slate-50 p-3 text-sm focus:border-[var(--color-red)] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {orderType === 'takeaway' && (
                  <div className="pt-2 animate-in fade-in">
                    <label htmlFor="takeaway-notes" className="block text-xs font-extrabold uppercase text-black/70 mb-1.5">
                      Pickup Time / Notes (Optional)
                    </label>
                    <input
                      id="takeaway-notes"
                      type="text"
                      value={takeawayNotes}
                      onChange={(e) => setTakeawayNotes(e.target.value)}
                      placeholder="e.g. Pickup in 20 mins, keep extra napkins"
                      className="w-full rounded-xl border border-black/15 bg-slate-50 p-3 text-sm focus:border-[var(--color-red)] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Payment Preview */}
              <div className="bg-white p-6 rounded-2xl border border-black/8 shadow-sm space-y-3">
                <div className="flex items-center gap-2 border-b border-black/10 pb-3">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--color-red)] text-white text-xs font-black">
                    3
                  </span>
                  <h2 className="font-black text-lg text-[var(--color-near-black)]">
                    Payment Method
                  </h2>
                </div>
                
                <div className="rounded-xl border border-amber-500/30 bg-amber-50/60 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-6 w-6 text-amber-600" />
                    <div>
                      <h4 className="font-black text-sm text-[var(--color-near-black)]">
                        Pay on Delivery / Cash at Counter
                      </h4>
                      <p className="text-xs text-black/60">
                        Pay via Cash, UPI, or Card upon receiving your meal
                      </p>
                    </div>
                  </div>
                  <CheckCircle className="h-5 w-5 text-amber-600 shrink-0" />
                </div>
              </div>

            </div>

            {/* Order Summary & Submit Button Column */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white p-6 rounded-2xl border border-black/8 shadow-sm space-y-4">
                <h3 className="font-black text-lg text-[var(--color-near-black)] border-b border-black/10 pb-3">
                  Order Summary ({summary.itemCount} Items)
                </h3>

                {/* Items preview list */}
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.cartItemId} className="flex items-center justify-between text-xs border-b border-black/5 pb-2">
                      <div>
                        <span className="font-black text-black">{item.quantity}x</span> {item.product.name}
                        {item.selectedVariant && (
                          <span className="text-black/50 block font-medium">({item.selectedVariant.optionName})</span>
                        )}
                      </div>
                      <span className="font-bold text-black shrink-0">₹{item.totalPrice}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-black/10 pt-3 space-y-2 text-xs">
                  <div className="flex justify-between text-black/70">
                    <span>Subtotal</span>
                    <span className="font-bold text-black">₹{summary.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-black/70">
                    <span>Taxes (5% GST)</span>
                    <span className="font-bold text-black">₹{summary.tax}</span>
                  </div>
                  <div className="flex justify-between text-black/70">
                    <span>Packaging</span>
                    <span className="font-bold text-black">₹{summary.packagingFee}</span>
                  </div>
                  {orderType === 'delivery' && (
                    <div className="flex justify-between text-black/70">
                      <span>Delivery Fee</span>
                      <span className="font-bold text-black">₹{summary.deliveryFee}</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-black/10 pt-3 flex items-center justify-between text-lg font-black text-[var(--color-near-black)]">
                  <span>Grand Total</span>
                  <span className="text-2xl text-[var(--color-red)]">₹{summary.total}</span>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full justify-center py-4 text-base font-black gap-2 mt-4"
                  variant="red"
                >
                  <Flame className="h-5 w-5" />
                  {submitting ? 'Placing Order...' : 'Confirm & Place Order'}
                </Button>
              </div>

            </div>

          </form>

        </div>
      </section>
    </main>
  )
}
