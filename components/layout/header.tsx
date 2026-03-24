'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useI18n } from '@/lib/i18n-context'
import { useCart } from '@/lib/cart-context'
import { LanguageSwitcher } from './language-switcher'
import { ShoppingBag, Menu, X, Watch } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'

export function Header() {
  const { t } = useI18n()
  const { totalItems } = useCart()
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/collections', label: t.nav.collections },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bg-background">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-8 pt-8">
                <Link 
                  href="/" 
                  className="flex items-center gap-2 text-xl font-semibold tracking-tight"
                  onClick={() => setIsOpen(false)}
                >
                  <Watch className="h-6 w-6 text-accent" />
                  <span>CHRONOS</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/admin"
                    className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                    onClick={() => setIsOpen(false)}
                  >
                    {t.nav.admin}
                  </Link>
                </nav>
                <div className="pt-4 border-t border-border">
                  <LanguageSwitcher />
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Watch className="h-6 w-6 text-accent lg:h-7 lg:w-7" />
            <span className="hidden sm:inline">CHRONOS</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden lg:block">
              <LanguageSwitcher />
            </div>
            <Link href="/cart" className="relative">
              <Button variant="ghost" size="icon" className="text-foreground">
                <ShoppingBag className="h-5 w-5" />
                <span className="sr-only">{t.nav.cart}</span>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-medium text-accent-foreground">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
            <Link href="/admin" className="hidden lg:block">
              <Button variant="outline" size="sm" className="text-sm">
                {t.nav.admin}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
