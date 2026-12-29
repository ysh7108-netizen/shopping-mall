'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react'

const navItems = [
  { label: 'New In', href: '#new' },
  { label: 'Clothing', href: '#categories' },
  { label: 'Bags', href: '#categories' },
  { label: 'Jewelry', href: '#categories' },
  { label: 'Journal', href: '#journal' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <p className="bg-primary px-4 py-2 text-center text-xs tracking-wide text-primary-foreground">
        {'신규 회원 첫 구매 10% 할인 · 7만원 이상 무료배송'}
      </p>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <div className="flex flex-1 items-center gap-8">
          <button
            type="button"
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <nav aria-label="주요 메뉴" className="hidden md:block">
            <ul className="flex items-center gap-7 text-sm">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link href="/" className="flex flex-col items-center leading-none" aria-label="ONDO 홈">
          <span className="font-serif text-2xl tracking-[0.3em]">ONDO</span>
          <span className="mt-1 text-[10px] tracking-[0.4em] text-muted-foreground">온도</span>
        </Link>

        <div className="flex flex-1 items-center justify-end gap-4">
          <button type="button" aria-label="검색" className="hover:text-primary">
            <Search className="size-5" />
          </button>
          <Link href="#" aria-label="마이페이지" className="hidden hover:text-primary sm:block">
            <User className="size-5" />
          </Link>
          <Link href="#" aria-label="장바구니, 0개 상품" className="relative hover:text-primary">
            <ShoppingBag className="size-5" />
            <span className="absolute -right-2 -top-1.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-accent-foreground">
              0
            </span>
          </Link>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="모바일 메뉴" className="border-t border-border md:hidden">
          <ul className="flex flex-col px-5 py-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-serif text-lg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
