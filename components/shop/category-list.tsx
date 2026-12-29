import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const categories = [
  { name: '아우터', en: 'Outer' },
  { name: '니트', en: 'Knit' },
  { name: '블라우스', en: 'Blouse' },
  { name: '스커트·팬츠', en: 'Bottom' },
  { name: '가방', en: 'Bag' },
  { name: '주얼리', en: 'Jewelry' },
]

export function CategoryList() {
  return (
    <section id="categories" aria-labelledby="categories-title" className="border-y border-border">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <h2 id="categories-title" className="sr-only">
          카테고리
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <li key={c.en}>
              <Link
                href="#"
                className="group flex items-center justify-between border-b border-border py-4 lg:border-b-0"
              >
                <span className="flex flex-col">
                  <span className="font-serif text-lg">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{c.en}</span>
                </span>
                <ArrowUpRight
                  className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
