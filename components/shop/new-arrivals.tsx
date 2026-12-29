import Link from 'next/link'
import { products } from '@/lib/products'
import { ProductCard } from './product-card'

export function NewArrivals() {
  return (
    <section id="new" aria-labelledby="new-title" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-xs tracking-[0.3em] text-muted-foreground">NEW ARRIVALS</p>
          <h2 id="new-title" className="font-serif text-3xl md:text-4xl text-balance">
            이번 주 새로 들어온 것들
          </h2>
        </div>
        <Link
          href="#"
          className="shrink-0 text-sm underline underline-offset-4 hover:text-primary"
        >
          전체 보기
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
