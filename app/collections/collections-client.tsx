'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ProductCard } from '@/components/products/product-card'
import { ProductFilters } from '@/components/products/product-filters'
import { useI18n } from '@/lib/i18n-context'
import { products } from '@/lib/products'

export default function CollectionsClient() {
  const { t } = useI18n()
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || 'all'

  const [category, setCategory] = useState(initialCategory)
  const [material, setMaterial] = useState('all')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 30000])
  const [sortBy, setSortBy] = useState('featured')

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Category filter
    if (category !== 'all') {
      result = result.filter((p) => p.category === category)
    }

    // Material filter
    if (material !== 'all') {
      result = result.filter((p) => p.material === material)
    }

    // Price filter
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        result.reverse()
        break
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
        break
    }

    return result
  }, [category, material, priceRange, sortBy])

  const handleClearFilters = () => {
    setCategory('all')
    setMaterial('all')
    setPriceRange([0, 30000])
    setSortBy('featured')
  }

  return (
    <main>
      <Header />

      <div className="pt-20 lg:pt-24">
        {/* Page Header */}
        <section className="bg-primary text-primary-foreground py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
              Collections
            </p>
            <h1 className="text-3xl font-light tracking-tight sm:text-4xl lg:text-5xl text-balance">
              {t.products.title}
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto text-pretty">
              {t.collections.subtitle}
            </p>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-12 lg:py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Filters */}
            <ProductFilters
              category={category}
              setCategory={setCategory}
              material={material}
              setMaterial={setMaterial}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              sortBy={sortBy}
              setSortBy={setSortBy}
              onClear={handleClearFilters}
            />

            {/* Results Count */}
            <p className="text-sm text-muted-foreground mt-6 mb-8">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'} found
            </p>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground">
                  No products found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}

