import { SiteHeader } from '@/components/shop/site-header'
import { Hero } from '@/components/shop/hero'
import { CategoryList } from '@/components/shop/category-list'
import { NewArrivals } from '@/components/shop/new-arrivals'
import { Editorial } from '@/components/shop/editorial'
import { Newsletter } from '@/components/shop/newsletter'
import { SiteFooter } from '@/components/shop/site-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <CategoryList />
        <NewArrivals />
        <Editorial />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  )
}
