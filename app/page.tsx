import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/home/hero'
import { FeaturedCollections } from '@/components/home/featured-collections'
import { BrandStory } from '@/components/home/brand-story'
import { Testimonials } from '@/components/home/testimonials'
import { Newsletter } from '@/components/home/newsletter'

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <FeaturedCollections />
      <BrandStory />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}
