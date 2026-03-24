'use client'

import { useI18n } from '@/lib/i18n-context'
import { testimonials } from '@/lib/products'
import { Star, Quote } from 'lucide-react'

export function Testimonials() {
  const { t, locale } = useI18n()

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
            Testimonials
          </p>
          <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            {t.testimonials.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative bg-card p-8 rounded-sm border border-border hover:border-accent/30 transition-colors"
            >
              {/* Quote Icon */}
              <Quote className="h-8 w-8 text-accent/30 mb-4" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              
              {/* Content */}
              <p className="text-foreground leading-relaxed text-pretty">
                {locale === 'zh' ? testimonial.contentZh : testimonial.content}
              </p>
              
              {/* Author */}
              <div className="mt-6 pt-6 border-t border-border">
                <p className="font-medium text-foreground">
                  {locale === 'zh' ? testimonial.nameZh : testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {locale === 'zh' ? testimonial.roleZh : testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
