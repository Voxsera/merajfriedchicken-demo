import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  IndianRupee,
  ShoppingBag,
  Users,
  TrendingUp,
  Clock,
  ArrowRight,
  Flame,
} from 'lucide-react'
import { analyticsService, type AnalyticsSummary } from '../../services/analyticsService'
import { orderService } from '../../services/orderService'
import type { Order } from '../../types/order'

export function AdminDashboardPage() {
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null)
  const [recentOrders, setRecentOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  const loadDashboardData = async () => {
    setLoading(true)
    const stats = await analyticsService.getAnalytics()
    setAnalytics(stats)
    const orders = await orderService.getAllOrders()
    setRecentOrders(orders.slice(0, 6))
    setLoading(false)
  }

  useEffect(() => {
    loadDashboardData()
    const unsubscribe = orderService.subscribeToOrders(() => {
      loadDashboardData()
    })
    return () => {
      unsubscribe()
    }
  }, [])

  if (loading || !analytics) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-28 rounded-2xl bg-white/5 animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Eyebrow */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time business performance & active kitchen orders.
          </p>
        </div>
        <Link
          to="/admin/orders"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-red)] px-4 py-2.5 text-xs font-black uppercase text-white shadow-lg hover:brightness-110 transition"
        >
          <ShoppingBag className="h-4 w-4" />
          Manage Orders ({analytics.pendingOrdersCount} Pending)
        </Link>
      </div>

      {/* 5 Key Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        
        {/* Total Revenue */}
        <div className="rounded-2xl border border-white/10 bg-[#140909] p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-extrabold uppercase">Total Revenue</span>
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400">
              <IndianRupee className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">₹{analytics.totalRevenue}</div>
          <div className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            <span>₹{analytics.todayRevenue} today</span>
          </div>
        </div>

        {/* Orders Count */}
        <div className="rounded-2xl border border-white/10 bg-[#140909] p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-extrabold uppercase">Total Orders</span>
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-amber-500/10 text-amber-400">
              <ShoppingBag className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{analytics.totalOrders}</div>
          <div className="text-[11px] text-slate-400 font-bold">Lifetime orders count</div>
        </div>

        {/* Total Customers */}
        <div className="rounded-2xl border border-white/10 bg-[#140909] p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-extrabold uppercase">Customers</span>
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-500/10 text-blue-400">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">
            {analytics.newCustomersCount + analytics.returningCustomersCount}
          </div>
          <div className="text-[11px] text-blue-400 font-bold">
            {analytics.returningCustomersCount} returning
          </div>
        </div>

        {/* Average Order Value */}
        <div className="rounded-2xl border border-white/10 bg-[#140909] p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-extrabold uppercase">Avg Order Value</span>
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-purple-500/10 text-purple-400">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">₹{analytics.averageOrderValue}</div>
          <div className="text-[11px] text-slate-400 font-bold">Per order average</div>
        </div>

        {/* Pending Orders */}
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 space-y-2">
          <div className="flex items-center justify-between text-amber-400">
            <span className="text-xs font-extrabold uppercase">Pending Orders</span>
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-amber-500 text-black">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-400">{analytics.pendingOrdersCount}</div>
          <div className="text-[11px] text-amber-300 font-bold">Needs kitchen attention</div>
        </div>

      </div>

      {/* Main Grid: Recent Orders & Popular Items */}
      <div className="grid gap-8 lg:grid-cols-12">
        
        {/* Recent Orders Table Column */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black uppercase text-white flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-[var(--color-red)]" />
              Recent Orders
            </h2>
            <Link
              to="/admin/orders"
              className="text-xs font-bold uppercase text-amber-400 hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#140909]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/10 bg-white/5 text-[10px] uppercase font-black text-slate-400">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-slate-500">
                      No orders recorded yet.
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-white/5 transition">
                      <td className="p-4 font-black text-white">{ord.orderNumber}</td>
                      <td className="p-4">
                        <div className="font-bold text-slate-200">{ord.customer.name}</div>
                        <div className="text-[10px] text-slate-500">{ord.customer.phone}</div>
                      </td>
                      <td className="p-4">
                        <span className="rounded bg-white/10 px-2 py-0.5 uppercase font-bold text-slate-300">
                          {ord.orderType}
                        </span>
                      </td>
                      <td className="p-4 font-black text-amber-400">₹{ord.total}</td>
                      <td className="p-4">
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${
                          ord.status === 'PENDING' || ord.status === 'received'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : ord.status === 'ACCEPTED'
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            : ord.status === 'PREPARING'
                            ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                            : ord.status === 'READY'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : ord.status === 'COMPLETED'
                            ? 'bg-gray-500/20 text-gray-300'
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {ord.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <Link
                          to={`/admin/orders/${ord.id}`}
                          className="rounded-lg bg-white/10 px-3 py-1.5 font-bold text-white hover:bg-white/20 transition"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Popular Products Side Column */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-lg font-black uppercase text-white flex items-center gap-2">
            <Flame className="h-5 w-5 text-amber-400" />
            Top Selling Items
          </h2>

          <div className="rounded-2xl border border-white/10 bg-[#140909] p-4 space-y-3">
            {analytics.popularProducts.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">No product sales yet.</p>
            ) : (
              analytics.popularProducts.map((p, idx) => (
                <div
                  key={p.name}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-6 w-6 place-items-center rounded-md bg-amber-500/20 text-amber-400 text-xs font-black">
                      #{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-xs font-black text-white">{p.name}</h4>
                      <p className="text-[10px] text-slate-400">{p.count} portions sold</p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-emerald-400">₹{p.revenue}</span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  )
}
