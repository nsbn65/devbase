import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategories, getPosts } from '@/lib/microcms'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'

export const revalidate = 300

type Props = {
  params: Promise<{ slug: string }>
  searchParams?: Promise<{ page?: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const catRes = await getCategories({ limit: 1, filters: `slug[equals]${slug}` })
  const category = catRes.contents[0]

  if (!category) return { title: 'Not found' }

  return {
    title: `Category: ${category.name} | devbase`,
    description: `${category.name} の記事一覧`,
  }
}

export default async function BlogCategoryPage({ params, searchParams }: Props) {
  const { slug } = await params
  const sp = (await searchParams) ?? {}
  const currentPage = Math.max(1, Number(sp.page ?? '1') || 1)

  const catRes = await getCategories({ limit: 1, filters: `slug[equals]${slug}` })
  const category = catRes.contents[0]
  if (!category) notFound()

  const limit = 10
  const offset = (currentPage - 1) * limit

  const res = await getPosts({
    limit,
    offset,
    orders: '-publishedAt',
    filters: `category[equals]${category.id}[and]noindex[not_equals]true`,
  })

  const totalPages = Math.max(1, Math.ceil(res.totalCount / limit))

  return (
    <main className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-zinc-600">devbase</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              Category: {category.name}
            </h1>
            <p className="mt-2 text-sm text-zinc-600">カテゴリ別の記事一覧</p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/blog"
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Blog
            </Link>
            <Link
              href="/"
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Home
            </Link>
          </div>
        </header>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {res.contents.length ? (
            res.contents.map((post) => <PostCard key={post.id} post={post} />)
          ) : (
            <div className="rounded-2xl border bg-white p-6 text-sm text-zinc-600 md:col-span-3">
              このカテゴリの記事はまだありません。
            </div>
          )}
        </div>

        <Pagination basePath={`/blog/category/${slug}`} currentPage={currentPage} totalPages={totalPages} />
      </div>
    </main>
  )
}
