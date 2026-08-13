import React, { useState, useEffect } from 'react'
import {
  UtensilsCrossed,
  Plus,
  Edit,
  Trash2,
  X,
  Eye,
  EyeOff,
  Search,
} from 'lucide-react'
import { menuService } from '../../services/menuService'
import type { Category, Product } from '../../types/menu'

export function AdminMenuPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Product Modal Form State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null)

  // Category Modal Form State
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null)

  const loadMenuData = async () => {
    setLoading(true)
    const cats = await menuService.getCategories()
    const prods = await menuService.getProducts()
    setCategories(cats)
    setProducts(prods)
    setLoading(false)
  }

  useEffect(() => {
    loadMenuData()
  }, [])

  const handleToggleAvailability = async (productId: string, currentAvailable: boolean) => {
    await menuService.toggleAvailability(productId, !currentAvailable)
    await loadMenuData()
  }

  const handleDeleteProduct = async (productId: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await menuService.deleteProduct(productId)
      await loadMenuData()
    }
  }

  const handleDeleteCategory = async (catId: string) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      await menuService.deleteCategory(catId)
      await loadMenuData()
    }
  }

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProduct?.name || !editingProduct?.price) return

    await menuService.saveProduct(editingProduct)
    setIsProductModalOpen(false)
    setEditingProduct(null)
    await loadMenuData()
  }

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCategory?.name) return

    await menuService.saveCategory(editingCategory)
    setIsCategoryModalOpen(false)
    setEditingCategory(null)
    await loadMenuData()
  }

  const filteredProducts = products.filter((p) => {
    if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      return p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    }
    return true
  })

  return (
    <div className="space-y-6 font-sans">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight flex items-center gap-3">
            <UtensilsCrossed className="h-7 w-7 text-[var(--color-red)]" />
            Menu & Inventory Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage categories, items, prices, availability, and bestseller flags.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setEditingCategory({ name: '', description: '' })
              setIsCategoryModalOpen(true)
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-black uppercase text-white hover:bg-white/10"
          >
            <Plus className="h-4 w-4" /> Add Category
          </button>

          <button
            onClick={() => {
              setEditingProduct({
                name: '',
                description: '',
                price: 199,
                categoryId: categories[0]?.id || 'fried-chicken',
                image: '/images/fried-chicken-hero.jpg',
                available: true,
                featured: false,
                tags: [],
              })
              setIsProductModalOpen(true)
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-red)] px-4 py-2.5 text-xs font-black uppercase text-white shadow-lg hover:brightness-110"
          >
            <Plus className="h-4 w-4" /> Add Product
          </button>
        </div>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#140909] p-4 rounded-2xl border border-white/10">
        
        {/* Category Pill Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`shrink-0 rounded-xl px-4 py-2 text-xs font-black uppercase transition ${
              selectedCategory === 'all'
                ? 'bg-[var(--color-red)] text-white'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            All Items ({products.length})
          </button>

          {categories.map((cat) => {
            const count = products.filter((p) => p.categoryId === cat.id).length
            const isActive = selectedCategory === cat.id

            return (
              <div key={cat.id} className="relative group shrink-0 flex items-center">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-black uppercase transition ${
                    isActive
                      ? 'bg-[var(--color-red)] text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {cat.name} ({count})
                </button>
                {isActive && (
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="ml-1 text-red-400 hover:text-red-300 p-1"
                    title="Delete Category"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* Search */}
        <div className="relative shrink-0 w-full md:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter menu items..."
            className="w-full rounded-xl border border-white/15 bg-white/5 pl-9 pr-3 py-2 text-xs text-white focus:outline-none"
          />
        </div>

      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-72 rounded-2xl bg-white/5 animate-pulse" />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#140909] p-12 text-center text-slate-400">
          <UtensilsCrossed className="mx-auto h-10 w-10 text-white/20 mb-3" />
          <p className="text-xs font-bold uppercase">No menu products found</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className={`flex flex-col justify-between rounded-2xl border bg-[#140909] overflow-hidden shadow-lg transition ${
                prod.available ? 'border-white/10' : 'border-red-500/40 opacity-75'
              }`}
            >
              {/* Product Header Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                <img src={prod.image} alt={prod.name} className="h-full w-full object-cover" />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                  {!prod.available && (
                    <span className="rounded-md bg-red-600 px-2 py-0.5 text-[10px] font-black uppercase text-white shadow">
                      Unavailable
                    </span>
                  )}
                  {prod.featured && (
                    <span className="rounded-md bg-amber-500 px-2 py-0.5 text-[10px] font-black uppercase text-black">
                      Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Product Content */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-black text-white text-base leading-snug">{prod.name}</h3>
                    <span className="font-black text-amber-400 text-base shrink-0">₹{prod.price}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {prod.description}
                  </p>
                </div>

                {/* Actions Bar */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  {/* Availability Toggle */}
                  <button
                    type="button"
                    onClick={() => handleToggleAvailability(prod.id, prod.available)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold uppercase transition ${
                      prod.available
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}
                  >
                    {prod.available ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {prod.available ? 'In Stock' : 'Out of Stock'}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(prod)
                        setIsProductModalOpen(true)
                      }}
                      className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                      title="Edit Product"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="grid h-8 w-8 place-items-center rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30"
                      title="Delete Product"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit/Create Product Modal */}
      {isProductModalOpen && editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#140909] p-6 space-y-5 text-white max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-black text-lg uppercase">
                {editingProduct.id ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setIsProductModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div>
                <label className="block font-black uppercase text-slate-400 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-black uppercase text-slate-400 mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={editingProduct.price || 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                    className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-black uppercase text-slate-400 mb-1">Category *</label>
                  <select
                    value={editingProduct.categoryId || categories[0]?.id}
                    onChange={(e) => setEditingProduct({ ...editingProduct, categoryId: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#140909] p-3 text-sm text-white focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-black uppercase text-slate-400 mb-1">Image URL</label>
                <input
                  type="text"
                  value={editingProduct.image || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                  placeholder="/images/fried-chicken-hero.jpg"
                  className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-black uppercase text-slate-400 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editingProduct.description || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProduct.available !== false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, available: e.target.checked })}
                    className="h-4 w-4 accent-[var(--color-red)] rounded"
                  />
                  <span className="font-bold uppercase text-slate-300">Available In Stock</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!editingProduct.featured}
                    onChange={(e) => setEditingProduct({ ...editingProduct, featured: e.target.checked })}
                    className="h-4 w-4 accent-amber-500 rounded"
                  />
                  <span className="font-bold uppercase text-amber-400">Featured Special</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[var(--color-red)] py-3 text-sm font-black uppercase text-white hover:brightness-110 transition mt-4"
              >
                Save Product
              </button>
            </form>

          </div>
        </div>
      )}

      {/* Edit/Create Category Modal */}
      {isCategoryModalOpen && editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#140909] p-6 space-y-5 text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-black text-lg uppercase">Add / Edit Category</h2>
              <button onClick={() => setIsCategoryModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
              <div>
                <label className="block font-black uppercase text-slate-400 mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={editingCategory.name || ''}
                  onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                  placeholder="e.g. Desserts & Shakes"
                  className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-black uppercase text-slate-400 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editingCategory.description || ''}
                  onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[var(--color-red)] py-3 text-sm font-black uppercase text-white hover:brightness-110 transition"
              >
                Save Category
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}
