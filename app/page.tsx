import Link from 'next/link'
import { getLatestPosts, getLatestWorks } from '@/lib/microcms'
import PostCard from '@/components/PostCard'
import WorkCard from '@/components/WorkCard'

export const revalidate = 300

export default async function Home() {
  const [{ contents: posts }, { contents: works }] = await Promise.all([getLatestPosts(3), getLatestWorks(3)])

  const visiblePosts = posts.filter((p) => !p.noindex)
  const visibleWorks = works.filter((w) => !w.noindex)

  return (
    <main className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <section className="mt-2 md:mt-6">
          <div className="rounded-2xl border bg-white p-6 md:p-10">
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="text-xl font-semibold tracking-tight md:text-2xl">About</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 md:text-base">
                  React / Next.js を軸に、作りながら学んだことを記録しています。Blog は実装ログ、Works は成果物。
                  小さく作って、速く公開して、改善する。
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  Aboutを見る
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 md:mt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="section-title text-xl font-semibold tracking-tight md:text-2xl">Latest Posts</h2>
              <p className="mt-1 text-sm text-zinc-600">最近書いた記事</p>
            </div>
            <Link href="/blog" className="text-sm font-medium text-zinc-900 hover:underline">
              一覧へ →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {visiblePosts.length ? (
              visiblePosts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <div className="rounded-2xl border bg-white p-6 text-sm text-zinc-600 md:col-span-3">
                まだ記事がありません。microCMSでpostsを公開するとここに表示されます。
              </div>
            )}
          </div>
        </section>

        <section className="mt-12 md:mt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight md:text-2xl">Latest Works</h2>
              <p className="mt-1 text-sm text-zinc-600">最近の制作</p>
            </div>
            <Link href="/works" className="text-sm font-medium text-zinc-900 hover:underline">
              一覧へ →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {visibleWorks.length ? (
              visibleWorks.map((work) => <WorkCard key={work.id} work={work} />)
            ) : (
              <div className="rounded-2xl border bg-white p-6 text-sm text-zinc-600 md:col-span-3">
                まだ実績がありません。microCMSで works を公開するとここに表示されます。
              </div>
            )}
          </div>
        </section>

        <footer className="mt-14 border-t pt-8 text-sm text-zinc-600">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p>© {new Date().getFullYear()} devbase</p>
            <div className="flex gap-4">
              <Link href="/about" className="hover:underline">
                About
              </Link>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
