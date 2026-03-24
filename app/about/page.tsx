'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { useI18n } from '@/lib/i18n-context'
import { Button } from '@/components/ui/button'
import { ArrowRight, Award, Shield, Sparkles, Clock } from 'lucide-react'

export default function AboutPage() {
  const { t, locale } = useI18n()

  const values = [
    {
      icon: Award,
      title: locale === 'zh' ? '卓越品质' : 'Excellence',
      description: locale === 'zh' 
        ? '每一枚时计都经过严格的质量检测，确保最高标准。'
        : 'Every timepiece undergoes rigorous quality testing to ensure the highest standards.',
    },
    {
      icon: Shield,
      title: locale === 'zh' ? '传承工艺' : 'Heritage',
      description: locale === 'zh'
        ? '百年传承的制表技艺，融合现代创新科技。'
        : 'A century of watchmaking expertise combined with modern innovation.',
    },
    {
      icon: Sparkles,
      title: locale === 'zh' ? '精湛技艺' : 'Craftsmanship',
      description: locale === 'zh'
        ? '每一个细节都由大师级工匠精心打磨。'
        : 'Every detail is meticulously crafted by master artisans.',
    },
    {
      icon: Clock,
      title: locale === 'zh' ? '永恒设计' : 'Timeless Design',
      description: locale === 'zh'
        ? '跨越时代的经典设计，永不过时。'
        : 'Classic designs that transcend generations and never go out of style.',
    },
  ]

  return (
    <main>
      <Header />

      <div className="pt-20 lg:pt-24">
        {/* Hero Section */}
        <section className="relative bg-primary text-primary-foreground py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=1920&q=80"
              alt="Watchmaking craftsmanship"
              fill
              className="object-cover opacity-30"
            />
          </div>
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
              Since 1923
            </p>
            <h1 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl text-balance">
              {t.about.title}
            </h1>
            <p className="mt-6 text-xl text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
              {t.story.description}
            </p>
          </div>
        </section>

        {/* Heritage Section */}
        <section id="heritage" className="py-20 lg:py-32 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
                  {t.about.heritage}
                </p>
                <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl text-balance">
                  {locale === 'zh' ? '超越时间的追求' : 'A Pursuit Beyond Time'}
                </h2>
                <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    {locale === 'zh'
                      ? '自1923年创立以来，CHRONOS始终致力于制表艺术的最高境界。我们的创始人深信，一枚出色的时计不仅仅是计时工具，更是艺术与工程的完美结合。'
                      : 'Since our founding in 1923, CHRONOS has been dedicated to the highest realms of watchmaking artistry. Our founder believed that an exceptional timepiece is not merely a timekeeping instrument, but a perfect fusion of art and engineering.'}
                  </p>
                  <p>
                    {locale === 'zh'
                      ? '每一枚CHRONOS时计都承载着数代工匠的智慧与心血，从最初的设计构思到最终的精密组装，每一个环节都追求极致完美。'
                      : 'Every CHRONOS timepiece carries the wisdom and dedication of generations of craftsmen, from initial design concepts to final precision assembly, with every step pursuing ultimate perfection.'}
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] relative overflow-hidden rounded-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80"
                    alt="Heritage"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-accent/30 rounded-sm hidden lg:block" />
              </div>
            </div>
          </div>
        </section>

        {/* Craftsmanship Section */}
        <section id="craftsmanship" className="py-20 lg:py-32 bg-secondary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="order-2 lg:order-1 relative">
                <div className="aspect-[4/5] relative overflow-hidden rounded-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80"
                    alt="Craftsmanship"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/10 rounded-sm hidden lg:block" />
              </div>
              <div className="order-1 lg:order-2">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
                  {t.about.craftsmanship}
                </p>
                <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl text-balance">
                  {locale === 'zh' ? '精湛的制表工艺' : 'The Art of Watchmaking'}
                </h2>
                <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    {locale === 'zh'
                      ? '我们的制表大师拥有数十年的专业经验，每一枚机芯都经过数百小时的精心打磨。从齿轮的啮合到表盘的装饰，每一个细节都展现着非凡的工艺水准。'
                      : 'Our master watchmakers possess decades of expertise, with each movement undergoing hundreds of hours of meticulous refinement. From gear engagement to dial decoration, every detail demonstrates extraordinary craftsmanship.'}
                  </p>
                  <p>
                    {locale === 'zh'
                      ? '我们坚持使用最优质的材料——瑞士机芯、蓝宝石水晶、18K黄金——确保每一枚时计都能经得起时间的考验。'
                      : 'We insist on using only the finest materials—Swiss movements, sapphire crystals, 18K gold—ensuring every timepiece can withstand the test of time.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
                {locale === 'zh' ? '我们的价值观' : 'Our Values'}
              </p>
              <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl text-balance">
                {locale === 'zh' ? '驱动我们前行的理念' : 'The Principles That Drive Us'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center p-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-light tracking-tight sm:text-4xl text-balance">
              {locale === 'zh' ? '探索我们的时计系列' : 'Explore Our Collections'}
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/70 text-pretty">
              {locale === 'zh'
                ? '发现您的下一枚传世之作'
                : 'Discover your next heirloom timepiece'}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/collections">
                <Button 
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 px-8"
                >
                  {t.collections.viewAll}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8"
                >
                  {t.nav.contact}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
