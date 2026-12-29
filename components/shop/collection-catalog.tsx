'use client'

import { useState } from 'react'
import { ProductCard } from '@/components/shop/product-card'
import { formatPrice, products } from '@/lib/products'

const prices = products.map((product) => product.salePrice ?? product.price)
const maximumAvailablePrice = Math.max(...prices)

export function CollectionCatalog() {
  const [maximumPrice, setMaximumPrice] = useState(maximumAvailablePrice)

  const filteredProducts = products.filter((product) => {
    const price = product.salePrice ?? product.price
    return price <= maximumPrice
  })

  return (
    <div className="grid gap-8 md:grid-cols-[220px_minmax(0,1fr)]">
      <aside aria-label="상품 필터" className="h-fit rounded-lg border border-border p-5">
        <fieldset className="flex flex-col gap-5">
          <legend className="font-serif text-lg">가격 범위</legend>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="maximum-price" className="text-sm text-muted-foreground">
                최대 가격
              </label>
              <output htmlFor="maximum-price" className="text-sm font-medium">
                {formatPrice(maximumPrice)}
              </output>
            </div>
            <input
              id="maximum-price"
              type="range"
              min={0}
              max={maximumAvailablePrice}
              step={1000}
              value={maximumPrice}
              onChange={(event) => setMaximumPrice(Number(event.target.value))}
              aria-valuetext={`${formatPrice(maximumPrice)} 이하`}
              className="w-full accent-primary"
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>0원</span>
              <span>최고 {formatPrice(maximumAvailablePrice)}</span>
            </div>
          </div>
        </fieldset>
      </aside>

      <div>
        <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-serif text-xl">전체 상품</h2>
          <p aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground">
            총 {filteredProducts.length}개 상품
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p
            role="status"
            className="rounded-lg border border-dashed border-border px-6 py-16 text-center text-muted-foreground"
          >
            선택한 가격대에 해당하는 상품이 없습니다.
          </p>
        )}
      </div>
    </div>
  )
}
