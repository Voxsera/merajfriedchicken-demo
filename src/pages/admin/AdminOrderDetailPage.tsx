import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Printer } from 'lucide-react'
import { orderService } from '../../services/orderService'
import type { Order, OrderStatus } from '../../types/order'
import { StatusTracker } from '../../components/order/StatusTracker'

export function AdminOrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchOrder() {
      if (!id) return
      setLoading(true)
      const found = await orderService.getOrderById(id)
      setOrder(found)
      setLoading(false)
    }

    fetchOrder()
  }, [id])

  const handleUpdateStatus = async (newStatus: OrderStatus) => {
    if (!order) return
    const updated = await orderService.updateOrderStatus(order.id, newStatus)
    if (updated) setOrder(updated)
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="h-96 rounded-2xl bg-white/5 animate-pulse" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="max-w-md mx-auto py-16 text-center text-slate-400">
        <h2 className="text-2xl font-black text-white">Order Not Found</h2>
        <p className="mt-2 text-xs">The requested order could not be located.</p>
        <button
          onClick={() => navigate('/admin/orders')}
          className="mt-6 rounded-xl bg-white/10 px-6 py-2.5 text-xs font-black uppercase text-white"
        >
          Back to Orders
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans">
      
      <button
        onClick={() => navigate('/admin/orders')}
        className="inline-flex items-center gap-2 text-xs font-black uppercase text-slate-400 hover:text-white transition"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Orders List
      </button>

      <div className="rounded-3xl border border-white/10 bg-[#140909] p-6 md:p-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-extrabold uppercase text-amber-400">Order Reference</span>
            <h1 className="text-3xl font-black text-white">{order.orderNumber}</h1>
            <p className="text-xs text-slate-400 mt-1">
              Placed on {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-black uppercase text-white hover:bg-white/15"
            >
              <Printer className="h-4 w-4" /> Print Kitchen Ticket
            </button>
          </div>
        </div>

        {/* Live Status Tracker */}
        <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
          <StatusTracker status={order.status} />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
          <span className="text-xs font-black uppercase text-slate-400 mr-2">Update Order Status:</span>
          
          <button
            onClick={() => handleUpdateStatus('ACCEPTED')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase transition ${
              order.status === 'ACCEPTED' ? 'bg-blue-600 text-white' : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            Accept
          </button>

          <button
            onClick={() => handleUpdateStatus('PREPARING')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase transition ${
              order.status === 'PREPARING' ? 'bg-purple-600 text-white' : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            Preparing
          </button>

          <button
            onClick={() => handleUpdateStatus('READY')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase transition ${
              order.status === 'READY' ? 'bg-emerald-600 text-white' : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            Ready
          </button>

          <button
            onClick={() => handleUpdateStatus('COMPLETED')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase transition ${
              order.status === 'COMPLETED' ? 'bg-slate-700 text-white' : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            Completed
          </button>

          <button
            onClick={() => handleUpdateStatus('CANCELLED')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase transition ${
              order.status === 'CANCELLED' ? 'bg-red-600 text-white' : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
            }`}
          >
            Cancel Order
          </button>
        </div>

        {/* Details Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          
          {/* Customer */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-3 text-xs">
            <h3 className="font-black uppercase text-amber-400 text-sm border-b border-white/10 pb-2">
              Customer Information
            </h3>
            <div>
              <span className="text-slate-400 block font-bold">Name</span>
              <span className="font-black text-white text-sm">{order.customer.name}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-bold">Phone</span>
              <a href={`tel:${order.customer.phone}`} className="font-bold text-amber-400 hover:underline">
                {order.customer.phone}
              </a>
            </div>
            <div>
              <span className="text-slate-400 block font-bold">Dining Mode</span>
              <span className="font-extrabold uppercase text-white bg-white/10 px-2 py-0.5 rounded inline-block mt-0.5">
                {order.orderType}
              </span>
            </div>
            {order.tableNumber && (
              <div>
                <span className="text-slate-400 block font-bold">Table Number</span>
                <span className="font-black text-amber-400 text-base">{order.tableNumber}</span>
              </div>
            )}
            {order.deliveryAddress && (
              <div>
                <span className="text-slate-400 block font-bold">Delivery Address</span>
                <p className="font-medium text-slate-200">{order.deliveryAddress}</p>
                {order.landmark && <p className="text-slate-400 mt-1">Landmark: {order.landmark}</p>}
              </div>
            )}
          </div>

          {/* Items Summary */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-3 text-xs">
            <h3 className="font-black uppercase text-amber-400 text-sm border-b border-white/10 pb-2">
              Ordered Items ({order.items.length})
            </h3>
            
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between items-start border-b border-white/5 pb-2">
                  <div>
                    <div className="font-black text-white text-sm">
                      {item.quantity}x {item.productName}
                    </div>
                    {item.variantName && <div className="text-slate-400">{item.variantName}</div>}
                    {item.addons && item.addons.length > 0 && (
                      <div className="text-amber-300">
                        Addons: {item.addons.map((a) => a.addonOptionName).join(', ')}
                      </div>
                    )}
                    {item.specialInstructions && (
                      <div className="text-slate-400 italic">"{item.specialInstructions}"</div>
                    )}
                  </div>
                  <span className="font-bold text-white shrink-0">₹{item.totalPrice}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-3 space-y-1 text-slate-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-white">₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes (5% GST)</span>
                <span className="font-bold text-white">₹{order.tax}</span>
              </div>
              <div className="flex justify-between">
                <span>Packaging</span>
                <span className="font-bold text-white">₹{order.packagingFee}</span>
              </div>
              {order.deliveryFee > 0 && (
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-bold text-white">₹{order.deliveryFee}</span>
                </div>
              )}
            </div>

            <div className="border-t border-white/10 pt-3 flex items-center justify-between text-base font-black text-white">
              <span>Grand Total</span>
              <span className="text-xl text-amber-400">₹{order.total}</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  )
}
