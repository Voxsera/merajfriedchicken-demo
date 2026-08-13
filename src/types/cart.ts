import type { Product } from './menu'

export type SelectedVariant = {
  groupId: string
  groupName: string
  optionId: string
  optionName: string
  price: number
}

export type SelectedAddon = {
  groupId: string
  groupName: string
  optionId: string
  optionName: string
  price: number
}

export type CartItem = {
  cartItemId: string
  productId: string
  product: Product
  quantity: number
  selectedVariant?: SelectedVariant
  selectedAddons: SelectedAddon[]
  specialInstructions?: string
  unitPrice: number
  totalPrice: number
}

export type CartSummary = {
  subtotal: number
  tax: number
  packagingFee: number
  deliveryFee: number
  total: number
  itemCount: number
}
