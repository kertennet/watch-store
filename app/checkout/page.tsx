'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { useI18n } from '@/lib/i18n-context'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, CreditCard, Lock, Check } from 'lucide-react'

export default function CheckoutPage() {
  const { t, locale } = useI18n()
  const { items, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState<'shipping' | 'payment' | 'complete'>('shipping')

  const shipping = totalPrice > 5000 ? 0 : 150
  const total = totalPrice + shipping

  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
  })

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep('payment')
  }

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      setStep('complete')
      clearCart()
    }, 2000)
  }

  if (items.length === 0 && step !== 'complete') {
    router.push('/cart')
    return null
  }

  if (step === 'complete') {
    return (
      <main>
        <Header />
        <div className="pt-20 lg:pt-24 min-h-screen bg-background">
          <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-16 text-center">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-3xl font-light tracking-tight text-foreground mb-4">
              {locale === 'zh' ? '订单已确认' : 'Order Confirmed'}
            </h1>
            <p className="text-muted-foreground mb-8">
              {locale === 'zh' 
                ? '感谢您的购买。我们已向您发送了订单确认邮件。' 
                : 'Thank you for your purchase. We have sent you an order confirmation email.'}
            </p>
            <Link href="/collections">
              <Button>{t.cart.continue}</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main>
      <Header />

      <div className="pt-20 lg:pt-24 min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Link */}
          <Link
            href="/cart"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {locale === 'zh' ? '返回购物车' : 'Back to Cart'}
          </Link>

          <h1 className="text-3xl font-light tracking-tight text-foreground mb-8">
            {t.checkout.title}
          </h1>

          {/* Progress Steps */}
          <div className="flex items-center gap-4 mb-12">
            <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-foreground' : 'text-accent'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step === 'shipping' ? 'bg-foreground text-background' : 'bg-accent text-accent-foreground'
              }`}>
                {step === 'payment' ? <Check className="h-4 w-4" /> : '1'}
              </div>
              <span className="text-sm font-medium">{t.checkout.shipping}</span>
            </div>
            <div className="flex-1 h-px bg-border" />
            <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-foreground' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step === 'payment' ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'
              }`}>
                2
              </div>
              <span className="text-sm font-medium">{t.checkout.payment}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Forms */}
            <div className="lg:col-span-2">
              {step === 'shipping' && (
                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">{locale === 'zh' ? '名' : 'First Name'}</Label>
                      <Input
                        id="firstName"
                        value={shippingInfo.firstName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">{locale === 'zh' ? '姓' : 'Last Name'}</Label>
                      <Input
                        id="lastName"
                        value={shippingInfo.lastName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">{t.contact.email}</Label>
                      <Input
                        id="email"
                        type="email"
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t.contact.phone}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={shippingInfo.phone}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">{t.contact.address}</Label>
                    <Input
                      id="address"
                      value={shippingInfo.address}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">{locale === 'zh' ? '城市' : 'City'}</Label>
                      <Input
                        id="city"
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country">{locale === 'zh' ? '国家' : 'Country'}</Label>
                      <Input
                        id="country"
                        value={shippingInfo.country}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, country: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">{locale === 'zh' ? '邮编' : 'Postal Code'}</Label>
                      <Input
                        id="postalCode"
                        value={shippingInfo.postalCode}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, postalCode: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full py-6">
                    {locale === 'zh' ? '继续支付' : 'Continue to Payment'}
                  </Button>
                </form>
              )}

              {step === 'payment' && (
                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <div className="bg-card p-6 rounded-sm border border-border">
                    <div className="flex items-center gap-2 mb-6">
                      <CreditCard className="h-5 w-5 text-accent" />
                      <h2 className="font-medium">{t.checkout.payment}</h2>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">{locale === 'zh' ? '卡号' : 'Card Number'}</Label>
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiry">{locale === 'zh' ? '有效期' : 'Expiry'}</Label>
                          <Input
                            id="expiry"
                            placeholder="MM/YY"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvc">CVC</Label>
                          <Input
                            id="cvc"
                            placeholder="123"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="cardName">{locale === 'zh' ? '持卡人姓名' : 'Name on Card'}</Label>
                        <Input
                          id="cardName"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Lock className="h-4 w-4" />
                    {locale === 'zh' ? '您的支付信息是安全加密的' : 'Your payment information is secure and encrypted'}
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep('shipping')}
                      className="flex-1"
                    >
                      {locale === 'zh' ? '返回' : 'Back'}
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 py-6"
                      disabled={isProcessing}
                    >
                      {isProcessing 
                        ? (locale === 'zh' ? '处理中...' : 'Processing...') 
                        : t.checkout.placeOrder}
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card p-6 rounded-sm border border-border sticky top-24">
                <h2 className="text-lg font-medium text-foreground mb-6">
                  {t.checkout.review}
                </h2>

                {/* Items */}
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="relative w-16 h-16 flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover rounded-sm"
                        />
                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          ${item.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{t.cart.subtotal}</span>
                    <span>${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{t.cart.shipping}</span>
                    <span>{shipping === 0 ? (locale === 'zh' ? '免运费' : 'Free') : `$${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-lg font-medium text-foreground pt-3 border-t border-border">
                    <span>{t.cart.total}</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
