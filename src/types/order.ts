import type { CartItem } from './cart'

export type OrderType = 'dine-in' | 'takeaway' | 'delivery'

export type OrderStatus =
  | 'PENDING'
  | 'ACCEPTED'
  | 'PREPARING'
  | 'READY'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'received'

export type Customer = {
  id?: string
  name: string
  phone: string
  totalOrders?: number
  totalSpent?: number
  lastOrderAt?: string
  createdAt?: string
}

export type OrderItemAddon = {
  id?: string
  orderItemId?: string
  addonGroupId?: string
  addonGroupName?: string
  addonOptionId?: string
  addonOptionName: string
  price: number
}

export type OrderItem = {
  id?: string
  orderId?: string
  productId: string
  productName: string
  productPrice: number
  quantity: number
  variantName?: string
  variantPrice?: number
  specialInstructions?: string
  unitPrice: number
  totalPrice: number
  addons: OrderItemAddon[]
}

export type Order = {
  id: string
  orderNumber: string
  customer: Customer
  orderType: OrderType
  tableNumber?: string
  deliveryAddress?: string
  landmark?: string
  takeawayNotes?: string
  items: OrderItem[]
  subtotal: number
  tax: number
  packagingFee: number
  deliveryFee: number
  total: number
  status: OrderStatus
  createdAt: string
  updatedAt: string
}

export type CreateOrderPayload = {
  customer: Customer
  orderType: OrderType
  tableNumber?: string
  deliveryAddress?: string
  landmark?: string
  takeawayNotes?: string
  items: CartItem[]
}
