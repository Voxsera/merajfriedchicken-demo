import { orderService } from './orderService'

export type AnalyticsSummary = {
  todayRevenue: number
  weeklyRevenue: number
  monthlyRevenue: number
  totalRevenue: number
  totalOrders: number
  pendingOrdersCount: number
  averageOrderValue: number
  newCustomersCount: number
  returningCustomersCount: number
  popularProducts: { name: string; count: number; revenue: number }[]
  dailySalesTrend: { day: string; sales: number; orders: number }[]
}

export const analyticsService = {
  async getAnalytics(): Promise<AnalyticsSummary> {
    const orders = await orderService.getAllOrders()
    const now = new Date()

    const todayStr = now.toISOString().split('T')[0]

    let todayRevenue = 0
    let weeklyRevenue = 0
    let monthlyRevenue = 0
    let totalRevenue = 0
    let pendingOrdersCount = 0

    const productSalesMap = new Map<string, { count: number; revenue: number }>()
    const customerOrdersCount = new Map<string, number>()

    orders.forEach((order) => {
      if (order.status === 'CANCELLED') return

      totalRevenue += order.total
      if (order.status === 'PENDING' || order.status === 'received') {
        pendingOrdersCount += 1
      }

      const orderDate = new Date(order.createdAt)
      const orderDateStr = orderDate.toISOString().split('T')[0]

      // Today's revenue
      if (orderDateStr === todayStr) {
        todayRevenue += order.total
      }

      // Weekly revenue (last 7 days)
      const diffDays = (now.getTime() - orderDate.getTime()) / (1000 * 3600 * 24)
      if (diffDays <= 7) {
        weeklyRevenue += order.total
      }

      // Monthly revenue (last 30 days)
      if (diffDays <= 30) {
        monthlyRevenue += order.total
      }

      // Customer count tracking
      const phoneKey = order.customer.phone.replace(/\D/g, '') || order.customer.name.toLowerCase()
      customerOrdersCount.set(phoneKey, (customerOrdersCount.get(phoneKey) || 0) + 1)

      // Product sales breakdown
      order.items.forEach((item) => {
        const existing = productSalesMap.get(item.productName)
        if (existing) {
          existing.count += item.quantity
          existing.revenue += item.totalPrice
        } else {
          productSalesMap.set(item.productName, {
            count: item.quantity,
            revenue: item.totalPrice,
          })
        }
      })
    })

    const popularProducts = Array.from(productSalesMap.entries())
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)

    let newCustomersCount = 0
    let returningCustomersCount = 0

    customerOrdersCount.forEach((count) => {
      if (count > 1) {
        returningCustomersCount += 1
      } else {
        newCustomersCount += 1
      }
    })

    const validOrders = orders.filter((o) => o.status !== 'CANCELLED')
    const averageOrderValue = validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0

    // Build 7-day daily sales trend
    const dailySalesTrend = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      const dateStr = d.toISOString().split('T')[0]
      const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' })

      const dayOrders = validOrders.filter((o) => o.createdAt.startsWith(dateStr))
      const daySales = dayOrders.reduce((sum, o) => sum + o.total, 0)

      return {
        day: dayLabel,
        sales: daySales,
        orders: dayOrders.length,
      }
    })

    return {
      todayRevenue,
      weeklyRevenue,
      monthlyRevenue,
      totalRevenue,
      totalOrders: validOrders.length,
      pendingOrdersCount,
      averageOrderValue,
      newCustomersCount,
      returningCustomersCount,
      popularProducts,
      dailySalesTrend,
    }
  },
}
