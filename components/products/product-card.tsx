'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useI18n } from '@/lib/i18n-context'
import { useCart } from '@/lib/cart-context'
import type { Product } from '@/lib/products'
import { Button } from '@/components/ui/button'
import { Star, ShoppingBag } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { t, locale } = useI18n()
  const { addItem } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: product.id,
      name: locale === 'zh' ? product.nameZh : product.name,
      price: product.price,
      image: product.image,
    })
  }

  return (
    <div className="group relative bg-card rounded-sm overflow-hidden border border-border hover:border-accent/30 transition-all duration-300">
      <Link href={`/product/${product.id}`}>
        {/* Image */}
        <div className="aspect-square relative overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={locale === 'zh' ? product.nameZh : product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.featured && (
            <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 text-xs font-medium uppercase tracking-wider">
              Featured
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-accent mb-1">
            {t.collections[product.category as keyof typeof t.collections] || product.category}
          </p>
          <h3 className="text-base font-medium text-foreground group-hover:text-accent transition-colors">
            {locale === 'zh' ? product.nameZh : product.name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating)
                      ? 'fill-accent text-accent'
                      : 'fill-muted text-muted'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviews})
            </span>
          </div>

          {/* Price & Add to Cart */}
          <div className="flex items-center justify-between mt-4">
            <p className="text-lg font-light text-foreground">
              ${product.price.toLocaleString()}
            </p>
            <Button
              size="sm"
              variant="ghost"
              className="h-9 w-9 p-0 hover:bg-accent hover:text-accent-foreground"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="sr-only">{t.products.addToCart}</span>
            </Button>
          </div>
        </div>
      </Link>
    </div>
  )
}
