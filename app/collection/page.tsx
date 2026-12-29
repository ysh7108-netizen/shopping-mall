import type { Metadata } from 'next'
import Link from 'next/link'
import { CollectionCatalog } from '@/components/shop/collection-catalog'
import { SiteFooter } from '@/components/shop/site-footer'
import { SiteHeader } from '@/components/shop/site-header'

export const metadata: Metadata = {
  title: '컬렉션 | ONDO 온도',
  description: 'ONDO의 2027 봄 컬렉션을 만나보세요.',
}

export default function CollectionPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16">
          <Link
            href="/"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            홈으로 돌아가기
          </Link>

          <div className="mb-10 mt-10 flex flex-col gap-3 md:mb-14">
            <p className="text-xs tracking-[0.3em] text-muted-foreground">2027 SPRING COLLECTION</p>
            <h1 className="font-serif text-4xl leading-tight text-balance md:text-6xl">
              천천히 고르고,
              <br />
              오래 곁에 두는 옷
            </h1>
            <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">
              좋은 소재와 담백한 실루엣으로 완성한 ONDO의 봄 컬렉션을 만나보세요.
            </p>
          </div>

          <CollectionCatalog />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
