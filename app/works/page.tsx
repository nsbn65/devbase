import Link from 'next/link'
import { getWorks } from '@/lib/microcms'
import WorkCard from '@/components/WorkCard'
import Pagination from '@/components/Pagination'

export const revalidate = 300

type Props = {
  searchParams?: Promise<{ page?: string }>
}

export default async function WorksPage({ searchParams }: Props) {
  const sp = (await searchParams) ?? {}
  const currentPage = Math.max(1, Number(sp.page ?? '1') || 1)

  const limit = 12
  const offset = (currentPage - 1) * limit

  const res = await getWorks({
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
            <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Works</h1>
            <p className="mt-2 text-sm text-zinc-600">制作物</p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/"
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Home
            </Link>
            <Link
              href="/blog"
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Blog
            </Link>
          </div>
        </header>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {res.contents.length ? (
            res.contents.map((work) => <WorkCard key={work.id} work={work} />)
          ) : (
            <div className="rounded-2xl border bg-white p-6 text-sm text-zinc-600 md:col-span-3">
              まだ実績がありません。microCMSで works を公開すると表示されます。
            </div>
          )}
        </div>

        <Pagination basePath="/works" currentPage={currentPage} totalPages={totalPages} />
      </div>
    </main>
  )
}
