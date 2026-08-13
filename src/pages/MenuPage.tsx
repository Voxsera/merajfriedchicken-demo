import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Search, Flame, Filter, X } from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { ProductCard } from '../components/menu/ProductCard'
import { ProductDetailModal } from '../components/menu/ProductDetailModal'
import { StickyMobileCart } from '../components/cart/StickyMobileCart'
import { menuService } from '../services/menuService'
import type { Category, Product } from '../types/menu'

export function MenuPage() {
  const { category: categorySlug } = useParams<{ category?: string }>()
  const navigate = useNavigate()

  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterFeatured, setFilterFeatured] = useState(false)
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      const cats = await menuService.getCategories()
      setCategories(cats)

      const activeCat = categorySlug || 'all'
      setSelectedCategory(activeCat)

      const prods = await menuService.getProducts()
      setProducts(prods)
      setLoading(false)
    }

    loadData()

    const handleMenuUpdate = () => {
      loadData()
    }

    window.addEventListener('mfc_menu_updated', handleMenuUpdate)
    return () => {
      window.removeEventListener('mfc_menu_updated', handleMenuUpdate)
    }
  }, [categorySlug])

  const handleCategorySelect = (catSlug: string) => {
    setSelectedCategory(catSlug)
    if (catSlug === 'all') {
      navigate('/menu')
    } else {
      navigate(`/menu/${catSlug}`)
    }
  }

  // Filter products dynamically
  const filteredProducts = products.filter((product) => {
    // Category match
    if (selectedCategory !== 'all') {
      const matchCat = categories.find(
        (c) => c.slug === selectedCategory || c.id === selectedCategory
      )
      if (matchCat && product.categoryId !== matchCat.id) {
        return false
      }
    }

    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      const matchesName = product.name.toLowerCase().includes(q)
      const matchesDesc = product.description.toLowerCase().includes(q)
      const matchesTags = product.tags?.some((t) => t.toLowerCase().includes(q))
      if (!matchesName && !matchesDesc && !matchesTags) {
        return false
      }
    }

    // Featured filter
    if (filterFeatured && !product.featured) {
      return false
    }

    return true
  })

  return (
    <main className="pb-24">
      <PageHeader
        eyebrow="Freshly Fried & Made to Order"
        title="Explore Miraj Fried Chicken Menu"
        copy="Order online for Dine-in, Takeaway, or Express Hot Delivery in Kishan Bagh & nearby areas."
      />

      <section className="px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Search Bar & Quick Filters Header */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-white p-4 md:p-5 rounded-2xl border border-black/8 shadow-sm mb-8">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-black/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chicken buckets, burgers, wings, drinks..."
                className="w-full rounded-xl border border-black/15 bg-slate-50 pl-11 pr-10 py-3 text-sm focus:border-[var(--color-red)] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--color-red)] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black/40 hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 shrink-0">
              <button
                type="button"
                onClick={() => setFilterFeatured((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-black uppercase transition ${
                  filterFeatured
                    ? 'bg-amber-500 text-[var(--color-near-black)] shadow-sm'
                    : 'bg-slate-100 text-black/70 hover:bg-slate-200'
                }`}
              >
                <Flame className="h-4 w-4 text-red-500" />
                Featured Specials
              </button>
            </div>
          </div>

          {/* Category Navigation Tabs (Mobile horizontal scroll / Desktop flex wrap) */}
          <div className="mb-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-3 no-scrollbar scroll-smooth">
              <button
                type="button"
                onClick={() => handleCategorySelect('all')}
                className={`shrink-0 rounded-xl px-5 py-3 text-sm font-black uppercase transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-[var(--color-red)] text-white shadow-md shadow-red-900/20'
                    : 'bg-white border border-black/10 text-black/80 hover:border-black/30'
                }`}
              >
                All Items ({products.length})
              </button>

              {categories.map((cat) => {
                const count = products.filter((p) => p.categoryId === cat.id).length
                const isActive = selectedCategory === cat.slug || selectedCategory === cat.id

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategorySelect(cat.slug)}
                    className={`shrink-0 rounded-xl px-5 py-3 text-sm font-black uppercase transition-all ${
                      isActive
                        ? 'bg-[var(--color-red)] text-white shadow-md shadow-red-900/20'
                        : 'bg-white border border-black/10 text-black/80 hover:border-black/30'
                    }`}
                  >
                    {cat.name} ({count})
                  </button>
                )
              })}
            </div>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-80 rounded-2xl bg-gray-200 animate-pulse" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-black/8 p-8">
              <Filter className="mx-auto h-12 w-12 text-black/20" />
              <h3 className="mt-4 text-xl font-black text-[var(--color-near-black)]">No items found</h3>
              <p className="mt-2 text-sm text-black/60">
                Try searching for something else or clear your category filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setFilterFeatured(false)
                  handleCategorySelect('all')
                }}
                className="mt-6 inline-flex rounded-xl bg-[var(--color-red)] px-6 py-2.5 text-xs font-black uppercase text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={(p) => setActiveProductModal(p)}
                />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeProductModal}
        isOpen={!!activeProductModal}
        onClose={() => setActiveProductModal(null)}
      />

      {/* Sticky Mobile Cart Bar */}
      <StickyMobileCart />
    </main>
  )
}
