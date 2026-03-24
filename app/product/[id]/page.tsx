'use client'

import { use, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { useI18n } from '@/lib/i18n-context'
import { useCart } from '@/lib/cart-context'
import { products } from '@/lib/products'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Star, Minus, Plus, ShoppingBag, Heart, Share2, Check, ArrowLeft } from 'lucide-react'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const { t, locale } = useI18n()
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)

  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: locale === 'zh' ? product.nameZh : product.name,
        price: product.price,
        image: product.image,
      })
    }
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return (
    <main>
      <Header />

      <div className="pt-20 lg:pt-24">
        {/* Breadcrumb */}
        <div className="bg-secondary py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/collections"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {locale === 'zh' ? '返回系列' : 'Back to Collections'}
            </Link>
          </div>
        </div>

        {/* Product Section */}
        <section className="py-12 lg:py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Product Image */}
              <div className="relative">
                <div className="aspect-square relative overflow-hidden rounded-sm bg-muted">
                  <Image
                    src={product.image}
                    alt={locale === 'zh' ? product.nameZh : product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {product.featured && (
                  <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-4 py-2 text-xs font-medium uppercase tracking-wider">
                    Featured
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="flex flex-col">
                {/* Category */}
                <p className="text-sm font-medium uppercase tracking-wider text-accent mb-2">
                  {t.collections[product.category as keyof typeof t.collections] || product.category}
                </p>

                {/* Name */}
                <h1 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl">
                  {locale === 'zh' ? product.nameZh : product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-3 mt-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-accent text-accent'
                            : 'fill-muted text-muted'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviews} {t.products.reviews})
                  </span>
                </div>

                {/* Price */}
                <p className="mt-6 text-3xl font-light text-foreground">
                  ${product.price.toLocaleString()}
                </p>

                {/* Description */}
                <p className="mt-6 text-muted-foreground leading-relaxed text-pretty">
                  {locale === 'zh' ? product.descriptionZh : product.description}
                </p>

                {/* Quantity & Add to Cart */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  {/* Quantity Selector */}
                  <div className="flex items-center border border-border rounded-sm">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-muted transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-6 py-3 text-center min-w-[60px]">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-muted transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <Button
                    size="lg"
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 py-6"
                    onClick={handleAddToCart}
                    disabled={isAdded}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-5 w-5 mr-2" />
                        {locale === 'zh' ? '已添加' : 'Added'}
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-5 w-5 mr-2" />
                        {t.products.addToCart}
                      </>
                    )}
                  </Button>

                  {/* Wishlist & Share */}
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="h-12 w-12">
                      <Heart className="h-5 w-5" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-12 w-12">
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="specs" className="mt-10">
                  <TabsList className="bg-muted">
                    <TabsTrigger value="specs">{t.products.specifications}</TabsTrigger>
                    <TabsTrigger value="description">{t.products.description}</TabsTrigger>
                  </TabsList>
                  <TabsContent value="specs" className="mt-6">
                    <dl className="space-y-4">
                      <div className="flex justify-between py-3 border-b border-border">
                        <dt className="text-muted-foreground">Movement</dt>
                        <dd className="font-medium">{product.specs.movement}</dd>
                      </div>
                      <div className="flex justify-between py-3 border-b border-border">
                        <dt className="text-muted-foreground">Case</dt>
                        <dd className="font-medium">{product.specs.case}</dd>
                      </div>
                      <div className="flex justify-between py-3 border-b border-border">
                        <dt className="text-muted-foreground">Water Resistance</dt>
                        <dd className="font-medium">{product.specs.waterResistance}</dd>
                      </div>
                      <div className="flex justify-between py-3 border-b border-border">
                        <dt className="text-muted-foreground">Crystal</dt>
                        <dd className="font-medium">{product.specs.crystal}</dd>
                      </div>
                    </dl>
                  </TabsContent>
                  <TabsContent value="description" className="mt-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {locale === 'zh' ? product.descriptionZh : product.description}
                    </p>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-16 bg-secondary">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-light tracking-tight text-foreground mb-8">
                {locale === 'zh' ? '相关产品' : 'Related Products'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <Link
                    key={relatedProduct.id}
                    href={`/product/${relatedProduct.id}`}
                    className="group bg-card rounded-sm overflow-hidden border border-border hover:border-accent/30 transition-all"
                  >
                    <div className="aspect-square relative overflow-hidden bg-muted">
                      <Image
                        src={relatedProduct.image}
                        alt={locale === 'zh' ? relatedProduct.nameZh : relatedProduct.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-foreground group-hover:text-accent transition-colors">
                        {locale === 'zh' ? relatedProduct.nameZh : relatedProduct.name}
                      </h3>
                      <p className="mt-1 text-muted-foreground">
                        ${relatedProduct.price.toLocaleString()}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      <Footer />
    </main>
  )
}
