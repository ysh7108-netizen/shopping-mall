export type Product = {
  id: string
  name: string
  category: string
  price: number
  salePrice?: number
  image: string
  tag?: string
}

// Placeholder catalog for layout — replace with real data source later.
export const products: Product[] = [
  {
    id: 'cashmere-cardigan',
    name: '캐시미어 라운드 카디건',
    category: 'Knit',
    price: 189000,
    image: '/images/product-1.png',
    tag: 'NEW',
  },
  {
    id: 'mini-tote',
    name: '소프트 레더 미니 토트',
    category: 'Bag',
    price: 248000,
    salePrice: 218000,
    image: '/images/product-2.png',
  },
  {
    id: 'silk-skirt',
    name: '실크 슬립 원피스',
    category: 'Dress',
    price: 156000,
    image: '/images/product-3.png',
    tag: 'BEST',
  },
  {
    id: 'gold-set',
    name: '데일리 골드 후프 세트',
    category: 'Jewelry',
    price: 98000,
    image: '/images/product-4.png',
  },
]

export function formatPrice(value: number) {
  return `${value.toLocaleString('ko-KR')}원`
}
