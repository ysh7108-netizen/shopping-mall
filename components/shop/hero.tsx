import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-10 md:grid-cols-12 md:items-center md:gap-8 md:px-8 md:pb-24 md:pt-16">
      <div className="flex flex-col gap-6 md:col-span-5">
        <p className="text-xs tracking-[0.3em] text-muted-foreground">2027 SPRING COLLECTION</p>
        <h1 className="font-serif text-4xl leading-tight text-balance md:text-6xl md:leading-tight">
          천천히 고르고,
          <br />
          오래 곁에 두는 옷
        </h1>
        <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">
          좋은 소재와 담백한 실루엣. 출근길부터 주말의 산책까지, 당신의 하루에 꼭 맞는 온도를
          고릅니다.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/collection"
            className="rounded-md bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            컬렉션 보기
          </Link>
          <Link
            href="#journal"
            className="rounded-md border border-foreground/20 px-7 py-3.5 text-sm font-medium transition-colors hover:bg-secondary"
          >
            스타일 저널
          </Link>
        </div>
      </div>

      <div className="relative md:col-span-7">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg md:aspect-square">
          <Image
            src="/images/hero.png"
            alt="린넨 블레이저와 와이드 팬츠를 입고 창가에 선 여성"
            fill
            priority
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-6 left-5 rounded-md bg-background px-5 py-4 shadow-sm md:-left-10 md:bottom-10">
          <p className="text-xs text-muted-foreground">Look 01</p>
          <p className="mt-1 font-serif text-base">린넨 테일러드 블레이저</p>
        </div>
      </div>
    </section>
  )
}
