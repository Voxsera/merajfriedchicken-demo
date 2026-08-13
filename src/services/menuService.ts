import { categories as initialCategories } from '../data/categories'
import { products as initialProducts } from '../data/products'
import type { Category, Product } from '../types/menu'
import { supabase, isSupabaseConfigured } from '../lib/supabase/client'

const CATEGORIES_KEY = 'mfc_admin_categories_v1'
const PRODUCTS_KEY = 'mfc_admin_products_v1'

function getStoredCategories(): Category[] {
  try {
    const saved = localStorage.getItem(CATEGORIES_KEY)
    return saved ? JSON.parse(saved) : initialCategories
  } catch {
    return initialCategories
  }
}

function saveStoredCategories(cats: Category[]) {
  try {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(cats))
    window.dispatchEvent(new Event('mfc_menu_updated'))
  } catch (err) {
    console.error('Failed to save categories:', err)
  }
}

function getStoredProducts(): Product[] {
  try {
    const saved = localStorage.getItem(PRODUCTS_KEY)
    return saved ? JSON.parse(saved) : initialProducts
  } catch {
    return initialProducts
  }
}

function saveStoredProducts(prods: Product[]) {
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(prods))
    window.dispatchEvent(new Event('mfc_menu_updated'))
  } catch (err) {
    console.error('Failed to save products:', err)
  }
}

export const menuService = {
  async getCategories(): Promise<Category[]> {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('categories').select('*').order('display_order')
      if (!error && data && data.length > 0) {
        return data.map((c) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          description: c.description,
          image: c.image_url,
          displayOrder: c.display_order,
        }))
      }
    }
    return getStoredCategories()
  },

  async saveCategory(cat: Partial<Category>): Promise<Category> {
    const categories = getStoredCategories()
    let updated: Category

    if (cat.id) {
      const idx = categories.findIndex((c) => c.id === cat.id)
      if (idx !== -1) {
        updated = { ...categories[idx], ...cat }
        categories[idx] = updated
      } else {
        updated = cat as Category
        categories.push(updated)
      }
    } else {
      updated = {
        id: 'cat_' + Math.random().toString(36).slice(2, 8),
        name: cat.name || 'New Category',
        slug: (cat.name || 'category').toLowerCase().replace(/\s+/g, '-'),
        description: cat.description,
        displayOrder: categories.length + 1,
      }
      categories.push(updated)
    }

    saveStoredCategories(categories)

    if (isSupabaseConfigured) {
      await supabase.from('categories').upsert({
        id: updated.id,
        name: updated.name,
        slug: updated.slug,
        description: updated.description,
        display_order: updated.displayOrder,
      })
    }

    return updated
  },

  async deleteCategory(id: string): Promise<boolean> {
    let categories = getStoredCategories()
    categories = categories.filter((c) => c.id !== id)
    saveStoredCategories(categories)

    if (isSupabaseConfigured) {
      await supabase.from('categories').delete().eq('id', id)
    }

    return true
  },

  async getProducts(filter?: {
    categoryId?: string
    searchQuery?: string
    featuredOnly?: boolean
    availableOnly?: boolean
  }): Promise<Product[]> {
    let result: Product[] = []

    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('products').select('*')
      if (!error && data && data.length > 0) {
        result = data.map((p) => ({
          id: p.id,
          categoryId: p.category_id,
          name: p.name,
          description: p.description,
          price: p.price,
          image: p.image,
          available: p.available,
          featured: p.featured,
          tags: p.tags || [],
        }))
      } else {
        result = getStoredProducts()
      }
    } else {
      result = getStoredProducts()
    }

    if (filter?.categoryId && filter.categoryId !== 'all') {
      result = result.filter((p) => p.categoryId === filter.categoryId)
    }

    if (filter?.searchQuery) {
      const q = filter.searchQuery.toLowerCase().trim()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
      )
    }

    if (filter?.featuredOnly) {
      result = result.filter((p) => p.featured)
    }

    if (filter?.availableOnly) {
      result = result.filter((p) => p.available)
    }

    return result
  },

  async getProductById(id: string): Promise<Product | null> {
    const products = await this.getProducts()
    return products.find((p) => p.id === id) || null
  },

  async saveProduct(prod: Partial<Product>): Promise<Product> {
    const products = getStoredProducts()
    let updated: Product

    if (prod.id) {
      const idx = products.findIndex((p) => p.id === prod.id)
      if (idx !== -1) {
        updated = { ...products[idx], ...prod }
        products[idx] = updated
      } else {
        updated = prod as Product
        products.push(updated)
      }
    } else {
      updated = {
        id: 'prod_' + Math.random().toString(36).slice(2, 9),
        categoryId: prod.categoryId || 'fried-chicken',
        name: prod.name || 'New Menu Item',
        description: prod.description || '',
        price: prod.price || 199,
        image: prod.image || '/images/fried-chicken-hero.jpg',
        available: prod.available !== undefined ? prod.available : true,
        featured: prod.featured || false,
        tags: prod.tags || [],
        variants: prod.variants || [],
        addons: prod.addons || [],
      }
      products.push(updated)
    }

    saveStoredProducts(products)

    if (isSupabaseConfigured) {
      await supabase.from('products').upsert({
        id: updated.id,
        category_id: updated.categoryId,
        name: updated.name,
        description: updated.description,
        price: updated.price,
        image: updated.image,
        available: updated.available,
        featured: updated.featured,
        tags: updated.tags,
      })
    }

    return updated
  },

  async toggleAvailability(id: string, available: boolean): Promise<Product | null> {
    const products = getStoredProducts()
    const idx = products.findIndex((p) => p.id === id)
    if (idx === -1) return null

    products[idx].available = available
    saveStoredProducts(products)

    if (isSupabaseConfigured) {
      await supabase.from('products').update({ available }).eq('id', id)
    }

    return products[idx]
  },

  async deleteProduct(id: string): Promise<boolean> {
    let products = getStoredProducts()
    products = products.filter((p) => p.id !== id)
    saveStoredProducts(products)

    if (isSupabaseConfigured) {
      await supabase.from('products').delete().eq('id', id)
    }

    return true
  },
}
