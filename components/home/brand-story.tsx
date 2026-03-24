'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useI18n } from '@/lib/i18n-context'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function BrandStory() {
  const { t } = useI18n()

  return (
    <section className="py-20 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] relative overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80"
                alt="Watchmaking craftsmanship"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-accent/30 rounded-sm hidden lg:block" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/10 rounded-sm hidden lg:block" />
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
              Since 1923
            </p>
            <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              {t.story.title}
            </h2>
            <p className="mt-2 text-xl font-light text-muted-foreground">
              {t.story.subtitle}
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed text-pretty">
              {t.story.description}
            </p>
            
            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-8">
              <div>
                <p className="text-3xl font-light text-foreground">100+</p>
                <p className="text-sm text-muted-foreground mt-1">Years</p>
              </div>
              <div>
                <p className="text-3xl font-light text-foreground">50K+</p>
                <p className="text-sm text-muted-foreground mt-1">Timepieces</p>
              </div>
              <div>
                <p className="text-3xl font-light text-foreground">120+</p>
                <p className="text-sm text-muted-foreground mt-1">Countries</p>
              </div>
            </div>

            <div className="mt-10">
              <Link href="/about">
                <Button 
                  variant="default"
                  size="lg"
                  className="px-8 py-6 text-sm uppercase tracking-wider"
                >
                  {t.story.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
