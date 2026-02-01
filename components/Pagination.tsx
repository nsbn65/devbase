import Link from 'next/link'

type Props = {
  basePath: string
  currentPage: number
  totalPages: number
}

export default function Pagination({ basePath, currentPage, totalPages }: Props) {
  if (totalPages <= 1) return null

  const prev = currentPage > 1 ? currentPage - 1 : null
  const next = currentPage < totalPages ? currentPage + 1 : null

  const makeHref = (page: number) => (page === 1 ? basePath : `${basePath}?page=${page}`)

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const windowed = pages.filter((p) => {
    if (p === 1 || p === totalPages) return true
    return Math.abs(p - currentPage) <= 2
  })

  return (
    <nav className="mt-10 flex items-center justify-center gap-2 text-sm">
      <Link
        href={prev ? makeHref(prev) : '#'}
        aria-disabled={!prev}
        className={[
          'rounded-full border bg-white px-4 py-2',
          prev ? 'hover:bg-zinc-50' : 'pointer-events-none opacity-40',
        ].join(' ')}
      >
        ← Prev
      </Link>

      <div className="flex items-center gap-1">
        {windowed.map((p, idx) => {
          const prevP = windowed[idx - 1]
          const showDots = idx > 0 && prevP && p - prevP > 1

          return (
            <span key={p} className="flex items-center gap-1">
              {showDots ? <span className="px-2 text-zinc-500">…</span> : null}
              <Link
                href={makeHref(p)}
                className={[
                  'min-w-9 rounded-full px-3 py-2 text-center',
                  p === currentPage
                    ? 'bg-zinc-900 text-white'
                    : 'border bg-white hover:bg-zinc-50',
                ].join(' ')}
              >
                {p}
              </Link>
            </span>
          )
        })}
      </div>

      <Link
        href={next ? makeHref(next) : '#'}
        aria-disabled={!next}
        className={[
          'rounded-full border bg-white px-4 py-2',
          next ? 'hover:bg-zinc-50' : 'pointer-events-none opacity-40',
        ].join(' ')}
      >
        Next →
      </Link>
    </nav>
  )
}
