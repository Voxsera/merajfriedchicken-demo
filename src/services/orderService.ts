import type { CreateOrderPayload, Order, OrderItem, OrderStatus } from '../types/order'
import { supabase, isSupabaseConfigured } from '../lib/supabase/client'

const STORAGE_KEY = 'mfc_orders_v1'

function getStoredOrders(): Order[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (err) {
    console.error('Failed to read stored orders:', err)
    return []
  }
}

function saveStoredOrders(orders: Order[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders))
    // Dispatch custom event for instant local reactive updates across components/tabs
    window.dispatchEvent(new Event('mfc_orders_updated'))
  } catch (err) {
    console.error('Failed to save orders to localStorage:', err)
  }
}

export const orderService = {
  async createOrder(payload: CreateOrderPayload): Promise<Order> {
    const orders = getStoredOrders()

    const orderId = 'ord_' + Math.random().toString(36).substring(2, 9) + Date.now().toString().slice(-4)
    const orderNumber = 'MFC-' + Math.floor(1000 + Math.random() * 9000)
    const now = new Date().toISOString()

    let subtotal = 0

    const orderItems: OrderItem[] = payload.items.map((cartItem, idx) => {
      subtotal += cartItem.totalPrice

      return {
        id: `item_${orderId}_${idx + 1}`,
        orderId,
        productId: cartItem.productId,
        productName: cartItem.product.name,
        productPrice: cartItem.product.price,
        quantity: cartItem.quantity,
        variantName: cartItem.selectedVariant?.optionName,
        variantPrice: cartItem.selectedVariant?.price,
        specialInstructions: cartItem.specialInstructions,
        unitPrice: cartItem.unitPrice,
        totalPrice: cartItem.totalPrice,
        addons: cartItem.selectedAddons.map((addon, aIdx) => ({
          id: `addon_${orderId}_${idx + 1}_${aIdx + 1}`,
          orderItemId: `item_${orderId}_${idx + 1}`,
          addonGroupId: addon.groupId,
          addonGroupName: addon.groupName,
          addonOptionId: addon.optionId,
          addonOptionName: addon.optionName,
          price: addon.price,
        })),
      }
    })

    const tax = Math.round(subtotal * 0.05)
    const packagingFee = 15
    const deliveryFee = payload.orderType === 'delivery' ? 35 : 0
    const total = subtotal + tax + packagingFee + deliveryFee

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      customer: {
        id: 'cust_' + Math.random().toString(36).substring(2, 8),
        name: payload.customer.name,
        phone: payload.customer.phone,
      },
      orderType: payload.orderType,
      tableNumber: payload.tableNumber,
      deliveryAddress: payload.deliveryAddress,
      landmark: payload.landmark,
      takeawayNotes: payload.takeawayNotes,
      items: orderItems,
      subtotal,
      tax,
      packagingFee,
      deliveryFee,
      total,
      status: 'PENDING',
      createdAt: now,
      updatedAt: now,
    }

    orders.unshift(newOrder)
    saveStoredOrders(orders)

    // Save to live Supabase if credentials exist
    if (isSupabaseConfigured) {
      try {
        await supabase.from('orders').insert({
          id: newOrder.id,
          order_number: newOrder.orderNumber,
          customer_name: newOrder.customer.name,
          customer_phone: newOrder.customer.phone,
          order_type: newOrder.orderType,
          status: newOrder.status,
          table_number: newOrder.tableNumber,
          delivery_address: newOrder.deliveryAddress,
          landmark: newOrder.landmark,
          takeaway_notes: newOrder.takeawayNotes,
          subtotal: newOrder.subtotal,
          tax: newOrder.tax,
          packaging_fee: newOrder.packagingFee,
          delivery_fee: newOrder.deliveryFee,
          total: newOrder.total,
        })
      } catch (err) {
        console.error('Supabase order insert error:', err)
      }
    }

    return newOrder
  },

  async getOrderById(orderId: string): Promise<Order | null> {
    const orders = getStoredOrders()
    const found = orders.find(
      (o) => o.id === orderId || o.orderNumber.toLowerCase() === orderId.toLowerCase()
    )

    if (found) return found

    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .or(`id.eq.${orderId},order_number.eq.${orderId}`)
        .single()

      if (!error && data) {
        return {
          id: data.id,
          orderNumber: data.order_number,
          customer: { name: data.customer_name, phone: data.customer_phone },
          orderType: data.order_type,
          tableNumber: data.table_number,
          deliveryAddress: data.delivery_address,
          landmark: data.landmark,
          takeawayNotes: data.takeaway_notes,
          items: [],
          subtotal: data.subtotal,
          tax: data.tax,
          packagingFee: data.packaging_fee,
          deliveryFee: data.delivery_fee,
          total: data.total,
          status: data.status,
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        }
      }
    }

    return null
  },

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order | null> {
    const orders = getStoredOrders()
    const index = orders.findIndex(
      (o) => o.id === orderId || o.orderNumber.toLowerCase() === orderId.toLowerCase()
    )

    if (index === -1) return null

    orders[index] = {
      ...orders[index],
      status,
      updatedAt: new Date().toISOString(),
    }

    saveStoredOrders(orders)

    if (isSupabaseConfigured) {
      await supabase.from('orders').update({ status, updated_at: new Date().toISOString() }).eq('id', orderId)
    }

    return orders[index]
  },

  async getAllOrders(): Promise<Order[]> {
    return getStoredOrders()
  },

  subscribeToOrders(onUpdate: (orders: Order[]) => void) {
    const handleStorageEvent = () => {
      onUpdate(getStoredOrders())
    }

    window.addEventListener('mfc_orders_updated', handleStorageEvent)
    window.addEventListener('storage', handleStorageEvent)

    if (isSupabaseConfigured) {
      const channel = supabase
        .channel('public:orders')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, async () => {
          const fresh = await orderService.getAllOrders()
          onUpdate(fresh)
        })
        .subscribe()

      return () => {
        window.removeEventListener('mfc_orders_updated', handleStorageEvent)
        window.removeEventListener('storage', handleStorageEvent)
        supabase.removeChannel(channel)
      }
    }

    return () => {
      window.removeEventListener('mfc_orders_updated', handleStorageEvent)
      window.removeEventListener('storage', handleStorageEvent)
    }
  },
}
