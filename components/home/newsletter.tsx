'use client'

import { useState } from 'react'
import { useI18n } from '@/lib/i18n-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowRight, Check } from 'lucide-react'

export function Newsletter() {
  const { t } = useI18n()
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setEmail('')
      setTimeout(() => setIsSubmitted(false), 3000)
    }
  }

  return (
    <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {/* Header */}
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
            Newsletter
          </p>
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl lg:text-5xl text-balance">
            {t.newsletter.title}
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/70 text-pretty">
            {t.newsletter.subtitle}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-10">
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder={t.newsletter.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent"
                required
              />
              <Button 
                type="submit"
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-6"
                disabled={isSubmitted}
              >
                {isSubmitted ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Subscribed
                  </>
                ) : (
                  <>
                    {t.newsletter.cta}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Privacy Note */}
          <p className="mt-4 text-xs text-primary-foreground/50">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </div>
      </div>
    </section>
  )
}
