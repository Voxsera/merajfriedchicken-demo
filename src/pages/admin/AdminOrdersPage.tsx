import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Check,
  Utensils,
  PackageCheck,
  CheckCircle2,
  Phone,
  MapPin,
  Bike,
  Store,
  RefreshCw,
} from 'lucide-react'
import { orderService } from '../../services/orderService'
import type { Order, OrderStatus } from '../../types/order'

export function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [statusFilter, setStatusFilter] = useState<string>('ALL')
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const loadOrders = async () => {
    setLoading(true)
    const data = await orderService.getAllOrders()
    setOrders(data)
    setLoading(false)
  }

  useEffect(() => {
    loadOrders()
    const unsubscribe = orderService.subscribeToOrders((updatedOrders) => {
      setOrders(updatedOrders)
    })
    return () => {
      unsubscribe()
    }
  }, [])

  const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
    setUpdatingId(orderId)
    await orderService.updateOrderStatus(orderId, newStatus)
    const fresh = await orderService.getAllOrders()
    setOrders(fresh)
    setUpdatingId(null)
  }

  const filteredOrders = orders.filter((o) => {
    if (statusFilter === 'ALL') return true
    if (statusFilter === 'PENDING') return o.status === 'PENDING' || o.status === 'received'
    return o.status === statusFilter
  })

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight flex items-center gap-3">
            <ShoppingBag className="h-7 w-7 text-[var(--color-red)]" />
            Live Real-time Orders CRM
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Orders update automatically in real-time. Manage kitchen workflow pipeline.
          </p>
        </div>

        <button
          onClick={loadOrders}
          className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-black uppercase text-white hover:bg-white/20 transition self-start sm:self-auto"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {['ALL', 'PENDING', 'ACCEPTED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'].map((st) => {
          const count = orders.filter((o) => {
            if (st === 'ALL') return true
            if (st === 'PENDING') return o.status === 'PENDING' || o.status === 'received'
            return o.status === st
          }).length

          const isActive = statusFilter === st

          return (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-black uppercase transition ${
                isActive
                  ? 'bg-[var(--color-red)] text-white shadow-lg'
                  : 'bg-[#140909] border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {st} ({count})
            </button>
          )
        })}
      </div>

      {/* Orders Grid */}
      {filteredOrders.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#140909] p-12 text-center text-slate-400">
          <ShoppingBag className="mx-auto h-12 w-12 text-white/20 mb-3" />
          <h3 className="text-base font-black uppercase text-white">No orders matching filter</h3>
          <p className="text-xs text-slate-500 mt-1">
            New customer orders will appear here in real-time.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredOrders.map((ord) => {
            const isUpdating = updatingId === ord.id

            return (
              <div
                key={ord.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#140909] p-5 shadow-xl space-y-4 hover:border-white/20 transition"
              >
                <div>
                  {/* Order Header Info */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <span className="text-xs font-black text-white">{ord.orderNumber}</span>
                      <div className="text-[10px] text-slate-400">
                        {new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>

                    <span className={`rounded-full px-3 py-1 text-[10px] font-black uppercase ${
                      ord.status === 'PENDING' || ord.status === 'received'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse'
                        : ord.status === 'ACCEPTED'
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        : ord.status === 'PREPARING'
                        ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                        : ord.status === 'READY'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : ord.status === 'COMPLETED'
                        ? 'bg-slate-700/50 text-slate-300'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {ord.status}
                    </span>
                  </div>

                  {/* Customer Details */}
                  <div className="py-3 space-y-1 text-xs">
                    <div className="font-extrabold text-white flex items-center gap-1.5">
                      {ord.orderType === 'delivery' && <Bike className="h-4 w-4 text-amber-400" />}
                      {ord.orderType === 'takeaway' && <Store className="h-4 w-4 text-amber-400" />}
                      {ord.orderType === 'dine-in' && <Utensils className="h-4 w-4 text-amber-400" />}
                      {ord.customer.name} ({ord.orderType.toUpperCase()})
                    </div>
                    <div className="text-slate-400 flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      <a href={`tel:${ord.customer.phone}`} className="hover:underline">{ord.customer.phone}</a>
                    </div>
                    {ord.tableNumber && (
                      <div className="text-amber-400 font-bold">Table Number: {ord.tableNumber}</div>
                    )}
                    {ord.deliveryAddress && (
                      <div className="text-slate-400 text-[11px] flex items-start gap-1">
                        <MapPin className="h-3 w-3 shrink-0 mt-0.5" />
                        <span className="truncate">{ord.deliveryAddress}</span>
                      </div>
                    )}
                  </div>

                  {/* Item List Preview */}
                  <div className="rounded-xl bg-white/5 p-3 space-y-1.5 text-xs text-slate-300">
                    {ord.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span><strong className="text-white">{item.quantity}x</strong> {item.productName}</span>
                        <span className="font-bold">₹{item.totalPrice}</span>
                      </div>
                    ))}
                    <div className="border-t border-white/10 pt-2 flex justify-between font-black text-white text-sm">
                      <span>Total Amount</span>
                      <span className="text-amber-400">₹{ord.total}</span>
                    </div>
                  </div>
                </div>

                {/* Workflow Status Action Buttons */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="grid grid-cols-2 gap-2">
                    {(ord.status === 'PENDING' || ord.status === 'received') && (
                      <button
                        disabled={isUpdating}
                        onClick={() => handleUpdateStatus(ord.id, 'ACCEPTED')}
                        className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-xs font-black uppercase text-white hover:bg-blue-500 transition"
                      >
                        <Check className="h-4 w-4" /> Accept Order
                      </button>
                    )}

                    {ord.status === 'ACCEPTED' && (
                      <button
                        disabled={isUpdating}
                        onClick={() => handleUpdateStatus(ord.id, 'PREPARING')}
                        className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl bg-purple-600 py-2.5 text-xs font-black uppercase text-white hover:bg-purple-500 transition"
                      >
                        <Utensils className="h-4 w-4" /> Start Preparing
                      </button>
                    )}

                    {ord.status === 'PREPARING' && (
                      <button
                        disabled={isUpdating}
                        onClick={() => handleUpdateStatus(ord.id, 'READY')}
                        className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-black uppercase text-white hover:bg-emerald-500 transition"
                      >
                        <PackageCheck className="h-4 w-4" /> Mark Order Ready
                      </button>
                    )}

                    {ord.status === 'READY' && (
                      <button
                        disabled={isUpdating}
                        onClick={() => handleUpdateStatus(ord.id, 'COMPLETED')}
                        className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl bg-slate-700 py-2.5 text-xs font-black uppercase text-white hover:bg-slate-600 transition"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Complete Order
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <Link
                      to={`/admin/orders/${ord.id}`}
                      className="flex-1 text-center rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold uppercase text-slate-200 hover:bg-white/10 transition"
                    >
                      View Full Details
                    </Link>

                    {ord.status !== 'COMPLETED' && ord.status !== 'CANCELLED' && (
                      <button
                        disabled={isUpdating}
                        onClick={() => handleUpdateStatus(ord.id, 'CANCELLED')}
                        className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-bold uppercase text-red-400 hover:bg-red-500/20 transition"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>

              </div>
            )
          })}
        </div>
      )}

    </div>
  )
}
