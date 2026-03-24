'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useI18n } from '@/lib/i18n-context'
import { products } from '@/lib/products'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function FeaturedCollections() {
  const { t, locale } = useI18n()
  const featuredProducts = products.filter((p) => p.featured).slice(0, 3)

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
            Collections
          </p>
          <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            {t.collections.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t.collections.subtitle}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="group relative overflow-hidden bg-card rounded-sm"
            >
              {/* Image Container */}
              <div className="aspect-[4/5] relative overflow-hidden bg-muted">
                <Image
                  src={product.image}
                  alt={locale === 'zh' ? product.nameZh : product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Quick View */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <Button 
                    variant="secondary" 
                    className="w-full bg-primary-foreground text-primary hover:bg-accent hover:text-accent-foreground"
                  >
                    {t.collections.viewAll}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-accent mb-2">
                  {t.collections[product.category as keyof typeof t.collections] || product.category}
                </p>
                <h3 className="text-lg font-medium text-foreground group-hover:text-accent transition-colors">
                  {locale === 'zh' ? product.nameZh : product.name}
                </h3>
                <p className="mt-2 text-lg font-light text-muted-foreground">
                  ${product.price.toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/collections">
            <Button 
              variant="outline" 
              size="lg"
              className="px-8 py-6 text-sm uppercase tracking-wider"
            >
              {t.collections.viewAll}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
