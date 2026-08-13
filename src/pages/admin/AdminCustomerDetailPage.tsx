import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Phone } from 'lucide-react'
import { customerService, type CustomerSummary } from '../../services/customerService'

export function AdminCustomerDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [customer, setCustomer] = useState<CustomerSummary | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCustomer() {
      if (!id) return
      setLoading(true)
      const found = await customerService.getCustomerById(id)
      setCustomer(found)
      setLoading(false)
    }

    fetchCustomer()
  }, [id])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="h-96 rounded-2xl bg-white/5 animate-pulse" />
      </div>
    )
  }

  if (!customer) {
    return (
      <div className="max-w-md mx-auto py-16 text-center text-slate-400">
        <h2 className="text-2xl font-black text-white">Customer Not Found</h2>
        <button
          onClick={() => navigate('/admin/customers')}
          className="mt-6 rounded-xl bg-white/10 px-6 py-2.5 text-xs font-black uppercase text-white"
        >
          Back to Directory
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans">
      
      <button
        onClick={() => navigate('/admin/customers')}
        className="inline-flex items-center gap-2 text-xs font-black uppercase text-slate-400 hover:text-white transition"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Customer Directory
      </button>

      {/* Customer Info Card */}
      <div className="rounded-3xl border border-white/10 bg-[#140909] p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-extrabold uppercase text-amber-400">Customer Profile</span>
            <h1 className="text-3xl font-black text-white">{customer.name}</h1>
            <a href={`tel:${customer.phone}`} className="text-sm font-bold text-amber-400 hover:underline flex items-center gap-1.5 mt-1">
              <Phone className="h-4 w-4" /> {customer.phone}
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-white/5 p-3 border border-white/5">
              <span className="text-[10px] text-slate-400 uppercase block font-bold">Total Spent</span>
              <span className="text-lg font-black text-emerald-400">₹{customer.totalSpent}</span>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/5">
              <span className="text-[10px] text-slate-400 uppercase block font-bold">Orders</span>
              <span className="text-lg font-black text-white">{customer.totalOrders}</span>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/5">
              <span className="text-[10px] text-slate-400 uppercase block font-bold">AOV</span>
              <span className="text-lg font-black text-amber-400">₹{customer.averageOrderValue}</span>
            </div>
          </div>
        </div>

        {/* Order History Timeline Table */}
        <div className="space-y-4">
          <h3 className="font-black uppercase text-white text-base">Complete Order History</h3>

          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/10 bg-white/5 text-[10px] uppercase font-black text-slate-400">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Date & Time</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Items Count</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {customer.ordersHistory.map((ord) => (
                  <tr key={ord.id} className="hover:bg-white/5 transition">
                    <td className="p-4 font-black text-white">{ord.orderNumber}</td>
                    <td className="p-4 text-slate-400">
                      {new Date(ord.createdAt).toLocaleString()}
                    </td>
                    <td className="p-4 uppercase font-bold text-slate-300">{ord.orderType}</td>
                    <td className="p-4 font-bold text-slate-300">{ord.items.length} items</td>
                    <td className="p-4 font-black text-emerald-400">₹{ord.total}</td>
                    <td className="p-4">
                      <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-black uppercase text-amber-400">
                        {ord.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        to={`/admin/orders/${ord.id}`}
                        className="rounded-lg bg-white/10 px-3 py-1.5 font-bold text-white hover:bg-white/20"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  )
}
