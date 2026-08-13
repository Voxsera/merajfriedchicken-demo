import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, Users, Flame } from 'lucide-react'
import { analyticsService, type AnalyticsSummary } from '../../services/analyticsService'

export function AdminAnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      const data = await analyticsService.getAnalytics()
      setAnalytics(data)
      setLoading(false)
    }

    loadData()
  }, [])

  if (loading || !analytics) {
    return (
      <div className="space-y-6">
        <div className="h-96 rounded-2xl bg-white/5 animate-pulse" />
      </div>
    )
  }

  const maxSalesInTrend = Math.max(...analytics.dailySalesTrend.map((d) => d.sales), 1)

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight flex items-center gap-3">
          <BarChart3 className="h-7 w-7 text-[var(--color-red)]" />
          Analytics & Performance Intelligence
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Revenue trends, order volumes, customer retention metrics, and top sellers.
        </p>
      </div>

      {/* Revenue Time Breakdown Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#140909] p-5 space-y-2">
          <span className="text-xs font-extrabold uppercase text-slate-400 block">Today's Revenue</span>
          <div className="text-2xl font-black text-emerald-400">₹{analytics.todayRevenue}</div>
          <span className="text-[11px] text-slate-500 font-bold block">Updated in real-time</span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#140909] p-5 space-y-2">
          <span className="text-xs font-extrabold uppercase text-slate-400 block">7-Day Weekly Revenue</span>
          <div className="text-2xl font-black text-white">₹{analytics.weeklyRevenue}</div>
          <span className="text-[11px] text-slate-500 font-bold block">Last 7 days total</span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#140909] p-5 space-y-2">
          <span className="text-xs font-extrabold uppercase text-slate-400 block">30-Day Monthly Revenue</span>
          <div className="text-2xl font-black text-amber-400">₹{analytics.monthlyRevenue}</div>
          <span className="text-[11px] text-slate-500 font-bold block">Last 30 days total</span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#140909] p-5 space-y-2">
          <span className="text-xs font-extrabold uppercase text-slate-400 block">Average Order Value</span>
          <div className="text-2xl font-black text-purple-400">₹{analytics.averageOrderValue}</div>
          <span className="text-[11px] text-slate-500 font-bold block">Across {analytics.totalOrders} orders</span>
        </div>
      </div>

      {/* 7-Day Sales Trend Bar Chart Visual */}
      <div className="rounded-3xl border border-white/10 bg-[#140909] p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h2 className="text-base font-black uppercase text-white flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-400" />
            7-Day Daily Sales Trend
          </h2>
          <span className="text-xs font-bold text-slate-400">Daily Revenue Peak: ₹{maxSalesInTrend}</span>
        </div>

        <div className="grid grid-cols-7 gap-3 items-end h-48 pt-6">
          {analytics.dailySalesTrend.map((d) => {
            const heightPercent = Math.max(10, Math.round((d.sales / maxSalesInTrend) * 100))

            return (
              <div key={d.day} className="flex flex-col items-center gap-2 group h-full justify-end">
                <div className="text-[10px] font-black text-amber-400 opacity-0 group-hover:opacity-100 transition">
                  ₹{d.sales}
                </div>
                <div className="w-full bg-white/5 rounded-t-xl overflow-hidden flex items-end h-full p-1">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-[var(--color-red)] to-amber-500 transition-all duration-500"
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
                <span className="text-xs font-black text-slate-400 uppercase">{d.day}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Grid: Customer Retention & Popular Products */}
      <div className="grid gap-6 lg:grid-cols-2">
        
        {/* Customer Retention Breakdown */}
        <div className="rounded-3xl border border-white/10 bg-[#140909] p-6 space-y-4">
          <h2 className="text-base font-black uppercase text-white flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-400" />
            Customer Retention & Acquisition
          </h2>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <span className="text-xs font-bold uppercase text-slate-400 block">New Customers</span>
              <span className="text-3xl font-black text-emerald-400 mt-1 block">
                {analytics.newCustomersCount}
              </span>
              <span className="text-[10px] text-slate-500 mt-1 block">First-time orders</span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <span className="text-xs font-bold uppercase text-slate-400 block">Returning Customers</span>
              <span className="text-3xl font-black text-amber-400 mt-1 block">
                {analytics.returningCustomersCount}
              </span>
              <span className="text-[10px] text-slate-500 mt-1 block">Repeat buyers</span>
            </div>
          </div>
        </div>

        {/* Top Product Performers */}
        <div className="rounded-3xl border border-white/10 bg-[#140909] p-6 space-y-4">
          <h2 className="text-base font-black uppercase text-white flex items-center gap-2">
            <Flame className="h-5 w-5 text-amber-400" />
            Top Revenue Generating Products
          </h2>

          <div className="space-y-3">
            {analytics.popularProducts.map((p, idx) => (
              <div key={p.name} className="flex items-center justify-between p-3 rounded-xl bg-white/5 text-xs">
                <div className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded bg-amber-500/20 text-amber-400 font-black">
                    #{idx + 1}
                  </span>
                  <div>
                    <h4 className="font-black text-white">{p.name}</h4>
                    <span className="text-slate-400">{p.count} units sold</span>
                  </div>
                </div>
                <span className="font-black text-emerald-400">₹{p.revenue}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  )
}
