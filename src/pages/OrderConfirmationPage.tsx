import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CheckCircle2, PhoneCall, RefreshCw, ShoppingBag, MapPin, Store, Utensils } from 'lucide-react'
import { orderService } from '../services/orderService'
import type { Order, OrderStatus } from '../types/order'
import { StatusTracker } from '../components/order/StatusTracker'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/common/PageHeader'

export function OrderConfirmationPage() {
  const { id } = useParams<{ id: string }>()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    async function loadOrder() {
      if (!id) return
      setLoading(true)
      const found = await orderService.getOrderById(id)
      setOrder(found)
      setLoading(false)
    }

    loadOrder()
  }, [id])

  const handleAdvanceStatus = async () => {
    if (!order) return
    setUpdating(true)

    const sequence: OrderStatus[] = ['PENDING', 'ACCEPTED', 'PREPARING', 'READY', 'COMPLETED']
    const currentIndex = sequence.indexOf(order.status)
    const nextIndex = (currentIndex + 1) % sequence.length
    const nextStatus = sequence[nextIndex]

    const updated = await orderService.updateOrderStatus(order.id, nextStatus)
    if (updated) {
      setOrder(updated)
    }
    setUpdating(false)
  }

  if (loading) {
    return (
      <main className="min-h-screen p-8 max-w-4xl mx-auto">
        <div className="h-96 rounded-2xl bg-gray-200 animate-pulse" />
      </main>
    )
  }

  if (!order) {
    return (
      <main className="min-h-screen py-16 text-center max-w-md mx-auto px-4">
        <h2 className="text-2xl font-black text-[var(--color-near-black)]">Order Not Found</h2>
        <p className="mt-2 text-sm text-black/60">
          We couldn't find an order matching #{id}.
        </p>
        <Button asChild className="mt-6" variant="red">
          <Link to="/menu">Back to Menu</Link>
        </Button>
      </main>
    )
  }

  return (
    <main className="pb-24">
      <PageHeader
        eyebrow="Order Confirmation"
        title="Order Received & Confirmed!"
        copy={`Thank you, ${order.customer.name}! Your order has been registered with Miraj Fried Chicken.`}
      />

      <section className="px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-8">
          
          {/* Order Header Card */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-black/8 shadow-xl space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-6">
              <div>
                <span className="text-xs font-black uppercase text-[var(--color-red)] tracking-wider">
                  Order Reference
                </span>
                <h1 className="text-3xl font-black text-[var(--color-near-black)]">
                  {order.orderNumber}
                </h1>
                <p className="text-xs text-black/50 mt-1">
                  Placed on {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-black uppercase text-emerald-800 border border-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Confirmed
                </span>
                
                {/* Status Simulator Button */}
                <button
                  type="button"
                  onClick={handleAdvanceStatus}
                  disabled={updating}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-black/70 hover:bg-slate-200 transition"
                  title="Simulate advancing order status"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${updating ? 'animate-spin' : ''}`} />
                  Test Status Update
                </button>
              </div>
            </div>

            {/* Visual Status Tracker Step Bar */}
            <div className="py-2">
              <h3 className="text-xs font-black uppercase text-black/60 mb-4">Live Order Tracker</h3>
              <StatusTracker status={order.status} />
            </div>

          </div>

          {/* Details Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            
            {/* Customer & Delivery Info */}
            <div className="bg-white p-6 rounded-2xl border border-black/8 shadow-sm space-y-4">
              <h3 className="font-black text-base text-[var(--color-near-black)] border-b border-black/10 pb-3 flex items-center gap-2">
                {order.orderType === 'delivery' && <MapPin className="h-5 w-5 text-[var(--color-red)]" />}
                {order.orderType === 'takeaway' && <Store className="h-5 w-5 text-[var(--color-red)]" />}
                {order.orderType === 'dine-in' && <Utensils className="h-5 w-5 text-[var(--color-red)]" />}
                Delivery & Customer Details
              </h3>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-xs text-black/50 block font-bold uppercase">Customer Name</span>
                  <span className="font-black text-black">{order.customer.name}</span>
                </div>

                <div>
                  <span className="text-xs text-black/50 block font-bold uppercase">Phone Number</span>
                  <span className="font-bold text-black">{order.customer.phone}</span>
                </div>

                <div>
                  <span className="text-xs text-black/50 block font-bold uppercase">Order Type</span>
                  <span className="font-extrabold uppercase text-[var(--color-red)] bg-red-50 px-2 py-0.5 rounded inline-block">
                    {order.orderType}
                  </span>
                </div>

                {order.tableNumber && (
                  <div>
                    <span className="text-xs text-black/50 block font-bold uppercase">Table Number</span>
                    <span className="font-black text-black text-base bg-amber-100 px-2 py-0.5 rounded inline-block">
                      {order.tableNumber}
                    </span>
                  </div>
                )}

                {order.deliveryAddress && (
                  <div>
                    <span className="text-xs text-black/50 block font-bold uppercase">Delivery Address</span>
                    <p className="font-medium text-black leading-relaxed mt-0.5">
                      {order.deliveryAddress}
                    </p>
                    {order.landmark && (
                      <span className="text-xs text-black/60 block mt-1">Landmark: {order.landmark}</span>
                    )}
                  </div>
                )}

                {order.takeawayNotes && (
                  <div>
                    <span className="text-xs text-black/50 block font-bold uppercase">Notes</span>
                    <p className="font-medium text-black">{order.takeawayNotes}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Itemized Bill & Total */}
            <div className="bg-white p-6 rounded-2xl border border-black/8 shadow-sm space-y-4">
              <h3 className="font-black text-base text-[var(--color-near-black)] border-b border-black/10 pb-3">
                Items Summary ({order.items.length})
              </h3>

              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-start text-xs border-b border-black/5 pb-2">
                    <div>
                      <div className="font-black text-black">
                        {item.quantity}x {item.productName}
                      </div>
                      {item.variantName && (
                        <div className="text-black/60">{item.variantName}</div>
                      )}
                      {item.addons && item.addons.length > 0 && (
                        <div className="text-amber-800">
                          Addons: {item.addons.map((a) => a.addonOptionName).join(', ')}
                        </div>
                      )}
                      {item.specialInstructions && (
                        <div className="text-black/50 italic">"{item.specialInstructions}"</div>
                      )}
                    </div>
                    <span className="font-bold text-black shrink-0">₹{item.totalPrice}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-black/10 pt-3 space-y-1.5 text-xs text-black/70">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-black">₹{order.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes (5% GST)</span>
                  <span className="font-bold text-black">₹{order.tax}</span>
                </div>
                <div className="flex justify-between">
                  <span>Packaging</span>
                  <span className="font-bold text-black">₹{order.packagingFee}</span>
                </div>
                {order.deliveryFee > 0 && (
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className="font-bold text-black">₹{order.deliveryFee}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-black/10 pt-3 flex items-center justify-between text-lg font-black text-[var(--color-near-black)]">
                <span>Total Amount</span>
                <span className="text-2xl text-[var(--color-red)]">₹{order.total}</span>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button asChild size="lg" variant="red">
              <Link to="/menu" className="gap-2">
                <ShoppingBag className="h-5 w-5" />
                Order Something Else
              </Link>
            </Button>
            
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-white px-6 py-3.5 text-sm font-black uppercase text-[var(--color-near-black)] hover:bg-slate-50 transition"
            >
              <PhoneCall className="h-4 w-4 text-[var(--color-red)]" />
              Call Restaurant Support
            </a>
          </div>

        </div>
      </section>
    </main>
  )
}
