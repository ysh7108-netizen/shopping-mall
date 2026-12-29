import Image from 'next/image'
import Link from 'next/link'

export function Editorial() {
  return (
    <section id="journal" aria-labelledby="journal-title" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:gap-16 md:px-8 md:py-28">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
          <Image
            src="/images/editorial.png"
            alt="니트를 입고 카페에서 책을 읽는 여성"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-xs tracking-[0.3em] text-primary-foreground/70">ONDO JOURNAL · VOL.12</p>
          <h2 id="journal-title" className="font-serif text-3xl leading-snug text-balance md:text-5xl md:leading-tight">
            오후 세 시,
            <br />
            나를 위한 작은 쉼표
          </h2>
          <p className="max-w-md leading-relaxed text-primary-foreground/80 text-pretty">
            바쁜 주중에도 나다움을 잃지 않는 법. 부드러운 캐시미어 한 벌로 완성하는 여유로운
            오후의 스타일링을 소개합니다.
          </p>
          <ul className="flex flex-col border-t border-primary-foreground/20">
            {['캐시미어 라운드 카디건', '와이드 울 슬랙스', '데일리 골드 후프 세트'].map((item) => (
              <li
                key={item}
                className="flex items-center justify-between border-b border-primary-foreground/20 py-3 text-sm"
              >
                <span>{item}</span>
                <Link href="#" className="text-primary-foreground/70 underline-offset-4 hover:underline hover:text-primary-foreground">
                  보기
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="#"
            className="self-start rounded-md bg-primary-foreground px-7 py-3.5 text-sm font-medium text-primary transition-opacity hover:opacity-90"
          >
            스토리 읽기
          </Link>
        </div>
      </div>
    </section>
  )
}
