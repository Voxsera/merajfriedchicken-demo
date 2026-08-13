import { categories } from './categories'
import { products } from './products'
import type { MenuItem } from '../types/content'

// Map new structured products to legacy MenuItem for backwards compatibility where needed
export const menuItems: MenuItem[] = products.map((p) => {
  const cat = categories.find((c) => c.id === p.categoryId)
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: p.price,
    category: cat ? cat.name : 'Chicken',
    image: p.image,
    featured: p.featured,
  }
})
