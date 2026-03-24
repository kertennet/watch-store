'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n-context'
import { Watch, Instagram, Twitter, Facebook, Youtube } from 'lucide-react'

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-xl font-semibold tracking-tight">
              <Watch className="h-6 w-6 text-accent" />
              <span>CHRONOS</span>
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              {t.story.description.slice(0, 100)}...
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              {t.nav.collections}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/collections?category=classic" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                  {t.collections.classic}
                </Link>
              </li>
              <li>
                <Link href="/collections?category=sport" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                  {t.collections.sport}
                </Link>
              </li>
              <li>
                <Link href="/collections?category=luxury" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                  {t.collections.luxury}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              {t.nav.about}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                  {t.about.heritage}
                </Link>
              </li>
              <li>
                <Link href="/about#craftsmanship" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                  {t.about.craftsmanship}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                  {t.footer.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/10 pt-8">
          <p className="text-center text-sm text-primary-foreground/50">
            &copy; {new Date().getFullYear()} CHRONOS. {t.footer.rights}.
          </p>
        </div>
      </div>
    </footer>
  )
}
