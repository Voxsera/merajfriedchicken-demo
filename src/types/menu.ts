export type Category = {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  displayOrder: number
}

export type VariantOption = {
  id: string
  name: string
  price: number
  isDefault?: boolean
}

export type VariantGroup = {
  id: string
  name: string
  required: boolean
  options: VariantOption[]
}

export type AddonOption = {
  id: string
  name: string
  price: number
}

export type AddonGroup = {
  id: string
  name: string
  maxSelect?: number
  options: AddonOption[]
}

export type Product = {
  id: string
  categoryId: string
  name: string
  description: string
  price: number
  image: string
  available: boolean
  featured: boolean
  tags?: string[]
  variants?: VariantGroup[]
  addons?: AddonGroup[]
}
