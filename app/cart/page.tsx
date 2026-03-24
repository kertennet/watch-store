'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { useI18n } from '@/lib/i18n-context'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react'

export default function CartPage() {
  const { t, locale } = useI18n()
  const { items, removeItem, updateQuantity, totalPrice } = useCart()

  const shipping = totalPrice > 5000 ? 0 : 150
  const total = totalPrice + shipping

  return (
    <main>
      <Header />

      <div className="pt-20 lg:pt-24 min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-light tracking-tight text-foreground mb-8">
            {t.cart.title}
          </h1>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-lg text-muted-foreground mb-6">{t.cart.empty}</p>
              <Link href="/collections">
                <Button>
                  {t.cart.continue}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 bg-card rounded-sm border border-border"
                  >
                    {/* Image */}
                    <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover rounded-sm"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-medium text-foreground">{item.name}</h3>
                        <p className="text-lg font-light text-foreground mt-1">
                          ${item.price.toLocaleString()}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity */}
                        <div className="flex items-center border border-border rounded-sm">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="px-4 py-2 text-center min-w-[40px]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors p-2"
                        >
                          <Trash2 className="h-5 w-5" />
                          <span className="sr-only">{t.cart.remove}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card p-6 rounded-sm border border-border sticky top-24">
                  <h2 className="text-lg font-medium text-foreground mb-6">
                    {locale === 'zh' ? '订单摘要' : 'Order Summary'}
                  </h2>

                  <div className="space-y-4">
                    <div className="flex justify-between text-muted-foreground">
                      <span>{t.cart.subtotal}</span>
                      <span>${totalPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>{t.cart.shipping}</span>
                      <span>{shipping === 0 ? (locale === 'zh' ? '免运费' : 'Free') : `$${shipping}`}</span>
                    </div>
                    {totalPrice < 5000 && (
                      <p className="text-xs text-accent">
                        {locale === 'zh' ? '满$5,000免运费' : 'Free shipping on orders over $5,000'}
                      </p>
                    )}
                    <div className="pt-4 border-t border-border">
                      <div className="flex justify-between text-lg font-medium text-foreground">
                        <span>{t.cart.total}</span>
                        <span>${total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <Link href="/checkout" className="block mt-6">
                    <Button className="w-full py-6">
                      {t.cart.checkout}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>

                  <Link href="/collections" className="block mt-4">
                    <Button variant="outline" className="w-full">
                      {t.cart.continue}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
