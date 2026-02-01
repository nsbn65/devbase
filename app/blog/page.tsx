import Link from 'next/link'
import { getPosts } from '@/lib/microcms'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'

export const revalidate = 300

type Props = {
  searchParams?: Promise<{ page?: string }>
}

export default async function BlogPage({ searchParams }: Props) {
  const sp = (await searchParams) ?? {}
  const currentPage = Math.max(1, Number(sp.page ?? '1') || 1)
  const limit = 10
  const offset = (currentPage - 1) * limit

  const res = await getPosts({
    limit,
    offset,
    orders: '-publishedAt',
    filters: 'noindex[not_equals]true',
  })

  const totalPages = Math.max(1, Math.ceil(res.totalCount / limit))

  return (
    <main className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-zinc-600">devbase</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Blog</h1>
            <p className="mt-2 text-sm text-zinc-600">
              開発しながら学んだことをまとめる
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/"
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Home
            </Link>
            <Link
              href="/works"
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Works
            </Link>
          </div>
        </header>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {res.contents.length ? (
            res.contents.map((post) => <PostCard key={post.id} post={post} />)
          ) : (
            <div className="rounded-2xl border bg-white p-6 text-sm text-zinc-600 md:col-span-3">
              まだ記事がありません。microCMSで posts を公開すると表示されます。
            </div>
          )}
        </div>

        <Pagination basePath="/blog" currentPage={currentPage} totalPages={totalPages} />
      </div>
    </main>
  )
}
