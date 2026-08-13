import React, { createContext, useContext, useEffect, useState } from 'react'
import type { CartItem, CartSummary, SelectedAddon, SelectedVariant } from '../types/cart'
import type { OrderType } from '../types/order'
import type { Product } from '../types/menu'

type CartContextType = {
  items: CartItem[]
  addToCart: (
    product: Product,
    quantity: number,
    selectedVariant?: SelectedVariant,
    selectedAddons?: SelectedAddon[],
    specialInstructions?: string
  ) => void
  removeFromCart: (cartItemId: string) => void
  updateQuantity: (cartItemId: string, quantity: number) => void
  editCartItem: (
    cartItemId: string,
    quantity: number,
    selectedVariant?: SelectedVariant,
    selectedAddons?: SelectedAddon[],
    specialInstructions?: string
  ) => void
  clearCart: () => void
  orderType: OrderType
  setOrderType: (type: OrderType) => void
  summary: CartSummary
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_STORAGE_KEY = 'mfc_cart_items_v1'

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [orderType, setOrderType] = useState<OrderType>('delivery')

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch (err) {
      console.error('Failed to save cart to localStorage:', err)
    }
  }, [items])

  const calculateUnitPrice = (
    basePrice: number,
    variant?: SelectedVariant,
    addons: SelectedAddon[] = []
  ): number => {
    const variantPrice = variant ? variant.price : 0
    const addonsPrice = addons.reduce((sum, a) => sum + a.price, 0)
    return Math.max(0, basePrice + variantPrice + addonsPrice)
  }

  const addToCart = (
    product: Product,
    quantity: number,
    selectedVariant?: SelectedVariant,
    selectedAddons: SelectedAddon[] = [],
    specialInstructions = ''
  ) => {
    const unitPrice = calculateUnitPrice(product.price, selectedVariant, selectedAddons)
    const totalPrice = unitPrice * quantity
    const cartItemId = 'citem_' + Math.random().toString(36).substring(2, 9)

    const newItem: CartItem = {
      cartItemId,
      productId: product.id,
      product,
      quantity,
      selectedVariant,
      selectedAddons,
      specialInstructions,
      unitPrice,
      totalPrice,
    }

    setItems((prev) => [...prev, newItem])
  }

  const removeFromCart = (cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId))
  }

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId)
      return
    }

    setItems((prev) =>
      prev.map((item) => {
        if (item.cartItemId === cartItemId) {
          return {
            ...item,
            quantity,
            totalPrice: item.unitPrice * quantity,
          }
        }
        return item
      })
    )
  }

  const editCartItem = (
    cartItemId: string,
    quantity: number,
    selectedVariant?: SelectedVariant,
    selectedAddons: SelectedAddon[] = [],
    specialInstructions = ''
  ) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.cartItemId === cartItemId) {
          const unitPrice = calculateUnitPrice(item.product.price, selectedVariant, selectedAddons)
          return {
            ...item,
            quantity,
            selectedVariant,
            selectedAddons,
            specialInstructions,
            unitPrice,
            totalPrice: unitPrice * quantity,
          }
        }
        return item
      })
    )
  }

  const clearCart = () => {
    setItems([])
  }

  // Calculate cart summary totals
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0)
  const tax = Math.round(subtotal * 0.05) // 5% GST
  const packagingFee = items.length > 0 ? 15 : 0
  const deliveryFee = items.length > 0 && orderType === 'delivery' ? 35 : 0
  const total = subtotal + tax + packagingFee + deliveryFee
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const summary: CartSummary = {
    subtotal,
    tax,
    packagingFee,
    deliveryFee,
    total,
    itemCount,
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        editCartItem,
        clearCart,
        orderType,
        setOrderType,
        summary,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
