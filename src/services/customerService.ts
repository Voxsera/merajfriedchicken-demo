import type { Customer, Order } from '../types/order'
import { orderService } from './orderService'

export type CustomerSummary = Customer & {
  id: string
  totalOrders: number
  totalSpent: number
  averageOrderValue: number
  lastOrderAt: string
  ordersHistory: Order[]
}

export const customerService = {
  async getCustomers(): Promise<CustomerSummary[]> {
    const allOrders = await orderService.getAllOrders()

    const customerMap = new Map<string, CustomerSummary>()

    allOrders.forEach((order) => {
      const phoneKey = order.customer.phone.replace(/\D/g, '') || order.customer.name.toLowerCase()
      const existing = customerMap.get(phoneKey)

      if (existing) {
        existing.totalOrders += 1
        existing.totalSpent += order.total
        existing.ordersHistory.push(order)
        if (new Date(order.createdAt) > new Date(existing.lastOrderAt)) {
          existing.lastOrderAt = order.createdAt
        }
        existing.averageOrderValue = Math.round(existing.totalSpent / existing.totalOrders)
      } else {
        const id = 'cust_' + Math.abs(phoneKey.split('').reduce((a, b) => (a << 5) - a + b.charCodeAt(0), 0)).toString(36)
        customerMap.set(phoneKey, {
          id,
          name: order.customer.name,
          phone: order.customer.phone,
          totalOrders: 1,
          totalSpent: order.total,
          averageOrderValue: order.total,
          lastOrderAt: order.createdAt,
          createdAt: order.createdAt,
          ordersHistory: [order],
        })
      }
    })

    return Array.from(customerMap.values()).sort(
      (a, b) => new Date(b.lastOrderAt).getTime() - new Date(a.lastOrderAt).getTime()
    )
  },

  async getCustomerById(id: string): Promise<CustomerSummary | null> {
    const customers = await this.getCustomers()
    return customers.find((c) => c.id === id || c.phone.includes(id)) || null
  },
}
