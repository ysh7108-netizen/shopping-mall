export function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="mx-auto max-w-3xl px-5 py-20 text-center md:py-28">
      <h2 id="newsletter-title" className="font-serif text-3xl text-balance md:text-4xl">
        가장 먼저 만나보세요
      </h2>
      <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted-foreground text-pretty">
        신상품 소식과 회원 전용 혜택, 계절마다 발행되는 스타일 저널을 메일로 보내드려요.
      </p>
      {/* TODO: connect subscription handler */}
      <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          이메일 주소
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          placeholder="이메일 주소"
          className="h-12 flex-1 rounded-md border border-input bg-background px-4 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
        />
        <button
          type="submit"
          className="h-12 rounded-md bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          구독하기
        </button>
      </form>
    </section>
  )
}
