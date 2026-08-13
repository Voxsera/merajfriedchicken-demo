import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Search } from 'lucide-react'
import { customerService, type CustomerSummary } from '../../services/customerService'

export function AdminCustomersPage() {
  const [customers, setCustomers] = useState<CustomerSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    async function loadCustomers() {
      setLoading(true)
      const data = await customerService.getCustomers()
      setCustomers(data)
      setLoading(false)
    }

    loadCustomers()
  }, [])

  const filteredCustomers = customers.filter((c) => {
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase().trim()
    return c.name.toLowerCase().includes(q) || c.phone.includes(q)
  })

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight flex items-center gap-3">
            <Users className="h-7 w-7 text-[var(--color-red)]" />
            Customer CRM Directory
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Track customer order frequencies, lifetime spent, and dining habits.
          </p>
        </div>

        {/* Search */}
        <div className="relative shrink-0 w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name or phone..."
            className="w-full rounded-xl border border-white/15 bg-white/5 pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Customer Directory Table */}
      {loading ? (
        <div className="h-96 rounded-2xl bg-white/5 animate-pulse" />
      ) : filteredCustomers.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#140909] p-12 text-center text-slate-400">
          <Users className="mx-auto h-12 w-12 text-white/20 mb-3" />
          <p className="text-xs font-bold uppercase">No customer records found</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#140909]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-white/5 text-[10px] uppercase font-black text-slate-400">
              <tr>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Total Orders</th>
                <th className="p-4">Total Spent</th>
                <th className="p-4">Average Order</th>
                <th className="p-4">Last Order</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredCustomers.map((cust) => (
                <tr key={cust.id} className="hover:bg-white/5 transition">
                  <td className="p-4 font-black text-white">{cust.name}</td>
                  <td className="p-4">
                    <a href={`tel:${cust.phone}`} className="font-bold text-amber-400 hover:underline">
                      {cust.phone}
                    </a>
                  </td>
                  <td className="p-4 font-extrabold text-slate-200">
                    <span className="rounded bg-white/10 px-2 py-0.5">{cust.totalOrders} orders</span>
                  </td>
                  <td className="p-4 font-black text-emerald-400">₹{cust.totalSpent}</td>
                  <td className="p-4 font-bold text-slate-300">₹{cust.averageOrderValue}</td>
                  <td className="p-4 text-slate-400">
                    {new Date(cust.lastOrderAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right">
                    <Link
                      to={`/admin/customers/${cust.id}`}
                      className="rounded-lg bg-white/10 px-3 py-1.5 font-bold text-white hover:bg-white/20 transition"
                    >
                      History
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  )
}
