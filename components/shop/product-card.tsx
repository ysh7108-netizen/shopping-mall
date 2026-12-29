'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatPrice, type Product } from '@/lib/products'

export function ProductCard({ product }: { product: Product }) {
  const [liked, setLiked] = useState(false)
  const discount = product.salePrice
    ? Math.round((1 - product.salePrice / product.price) * 100)
    : 0

  return (
    <article className="group flex flex-col gap-4">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
        <Link href="#" aria-label={product.name}>
          <Image
            src={product.image || '/placeholder.svg'}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-sm bg-background px-2 py-1 text-[10px] font-medium tracking-widest">
            {product.tag}
          </span>
        )}
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          aria-pressed={liked}
          aria-label={liked ? '위시리스트에서 제거' : '위시리스트에 추가'}
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background/80 backdrop-blur transition-colors hover:bg-background"
        >
          <Heart className={cn('size-4', liked && 'fill-accent text-accent')} />
        </button>
        <button
          type="button"
          className="absolute inset-x-3 bottom-3 translate-y-2 rounded-md bg-primary py-3 text-sm font-medium text-primary-foreground opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          장바구니 담기
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-xs tracking-wide text-muted-foreground">{product.category}</p>
        <h3 className="text-sm md:text-base">
          <Link href="#" className="hover:underline underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="flex items-baseline gap-2 text-sm">
          {product.salePrice ? (
            <>
              <span className="font-medium text-destructive">{discount}%</span>
              <span className="font-medium">{formatPrice(product.salePrice)}</span>
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.price)}
              </span>
            </>
          ) : (
            <span className="font-medium">{formatPrice(product.price)}</span>
          )}
        </p>
      </div>
    </article>
  )
}
