import Link from 'next/link'

export const revalidate = 300

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50">
            ← Home
          </Link>
          <div className="flex gap-2">
            <Link
              href="/blog"
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50">
              Blog
            </Link>
            <Link
              href="/works"
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50">
              Works
            </Link>
          </div>
        </div>

        <header className="mt-8 space-y-3">
          <p className="text-sm font-medium text-zinc-600">devbase</p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">About</h1>
          <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
            React / Next.js を中心に、作りながら学んだこと・作ったものを積み上げるサイトです。
            実装ログはBlogに、成果物はWorksにまとめています。
          </p>
        </header>

        <section className="mt-8 space-y-4 rounded-2xl border bg-white p-6 md:p-8">
          <h2 className="text-lg font-semibold tracking-tight">やっていること</h2>
          <div className="space-y-3 text-sm leading-relaxed text-zinc-700 md:text-base">
            <p>
              microCMS などのヘッドレスCMSと Next.js（App Router）を軸に、
              コンテンツサイトや小規模な業務アプリを作りながらスキルアップしています。
            </p>
            <p>
              実務で使える形を重視して、ISR / Webhook / 状態管理 / UI設計 まで含めて反復しています。
            </p>
          </div>
        </section>

        <section className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border bg-white p-6 md:p-8">
            <h2 className="text-lg font-semibold tracking-tight">スタック</h2>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {[
                'React',
                'Next.js',
                'TypeScript',
                'microCMS',
                'Supabase',
                'Tailwind CSS',
                'SCSS',
                'Vercel',
              ].map((t) => (
                <span key={t} className="rounded-full bg-zinc-100 px-2 py-1 text-zinc-700">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6 md:p-8">
            <h2 className="text-lg font-semibold tracking-tight">このサイトの方針</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-700 md:text-base">
              <li>作ったものを小さく公開して積み上げる</li>
              <li>実装の判断理由をBlogに残す</li>
              <li>見た目はシンプル、読みやすさ重視</li>
            </ul>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border bg-white p-6 md:p-8">
          <h2 className="text-lg font-semibold tracking-tight">連絡</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 md:text-base">
            お問い合わせは Contact からお願いします。
          </p>
          <div className="mt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Contactへ →
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
