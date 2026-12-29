import Link from 'next/link'

const columns = [
  { title: 'Shop', links: ['New In', 'Clothing', 'Bags', 'Jewelry', 'Sale'] },
  { title: 'Help', links: ['주문·배송 조회', '교환·반품', '사이즈 가이드', '자주 묻는 질문'] },
  { title: 'About', links: ['브랜드 스토리', '스타일 저널', '오프라인 쇼룸', 'Instagram'] },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-5 md:px-8">
        <div className="flex flex-col gap-3 md:col-span-2">
          <span className="font-serif text-2xl tracking-[0.3em]">ONDO</span>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            일상의 온도를 고르는 셀렉트숍.
            <br />
            고객센터 1588-0000 · 평일 10:00 - 17:00
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
            <h3 className="text-xs tracking-[0.3em] text-muted-foreground">{col.title.toUpperCase()}</h3>
            <ul className="flex flex-col gap-2 text-sm">
              {col.links.map((link) => (
                <li key={link}>
                  <Link href="#" className="hover:text-primary">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-muted-foreground md:px-8">
          {'© 2027 ONDO. All rights reserved.'}
        </p>
      </div>
    </footer>
  )
}
