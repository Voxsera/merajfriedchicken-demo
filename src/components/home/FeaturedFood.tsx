import { Link, useNavigate } from 'react-router-dom'
import { products } from '../../data/products'
import { Button } from '../ui/Button'
import { ProductCard } from '../menu/ProductCard'

export function FeaturedFood() {
  const navigate = useNavigate()
  const featuredProducts = products.filter((item) => item.featured)

  return (
    <section className="px-4 py-16 md:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase text-[var(--color-red)]">Featured Specials</p>
            <h2 className="mt-3 max-w-3xl text-4xl font-black leading-tight text-[var(--color-near-black)] md:text-5xl">
              Signature fried chicken & favorite combos.
            </h2>
          </div>
          <Button asChild variant="red">
            <Link to="/menu">View Full Menu</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={(p) => navigate(`/product/${p.id}`)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
