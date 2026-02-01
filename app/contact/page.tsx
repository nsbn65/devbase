import Link from 'next/link'

export const revalidate = 300

export default function ContactPage() {
  const email = 'yourname@example.com'
  const subject = encodeURIComponent('devbase お問い合わせ')
  const body = encodeURIComponent('お名前：\n内容：\n')
  const mailto = `mailto:${email}?subject=${subject}&body=${body}`

  return (
    <main className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
          >
            ← Home
          </Link>
          <div className="flex gap-2">
            <Link
              href="/about"
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Blog
            </Link>
          </div>
        </div>

        <header className="mt-8 space-y-3">
          <p className="text-sm font-medium text-zinc-600">devbase</p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Contact</h1>
          <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
            連絡はメールでお願いします。下のボタンから本文テンプレ付きで起動できます。
          </p>
        </header>

        <section className="mt-8 rounded-2xl border bg-white p-6 md:p-8">
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-zinc-900">Email</p>
              <p className="mt-1 text-sm text-zinc-600">{email}</p>
            </div>

            <a
              href={mailto}
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
            >
              メールを作成する →
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}
