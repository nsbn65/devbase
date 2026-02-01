import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getWorkBySlug } from '@/lib/microcms'

export const revalidate = 300

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const work = await getWorkBySlug(slug)

  if (!work || work.noindex) return { title: 'Not found' }

  const title = work.title
  const description = work.description?.trim() || ''
  const images = work.thumbnail?.url ? [{ url: work.thumbnail.url }] : undefined

  return {
    title,
    description,
    robots: work.noindex ? 'noindex' : 'index,follow',
    openGraph: { title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params
  const work = await getWorkBySlug(slug)

  if (!work || work.noindex) notFound()

  const tech = work.tech ?? []

  return (
    <main className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/works"
            className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
          >
            ← Works
          </Link>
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
        </div>

        <header className="mt-8 space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{work.title}</h1>

          {work.description ? (
            <p className="text-sm leading-relaxed text-zinc-600 md:text-base">{work.description}</p>
          ) : null}

          {tech.length ? (
            <div className="flex flex-wrap gap-2 pt-1">
              {tech.map((t) => (
                <span key={t} className="rounded-full bg-white px-2 py-1 text-xs text-zinc-700 ring-1 ring-zinc-200">
                  {t}
                </span>
              ))}
            </div>
          ) : null}

          {work.url ? (
            <a
              href={work.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Visit site <span className="opacity-80">↗</span>
            </a>
          ) : null}
        </header>

        {work.thumbnail?.url ? (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-zinc-100">
            <Image
              src={work.thumbnail.url}
              alt={work.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        ) : null}

        {work.content ? (
          <article
            className="rich mt-10 rounded-2xl border bg-white p-6 md:p-8"
            dangerouslySetInnerHTML={{ __html: work.content }}
          />
        ) : (
          <div className="mt-10 rounded-2xl border bg-white p-6 text-sm text-zinc-600 md:p-8">
            詳細は準備中です。
          </div>
        )}
      </div>
    </main>
  )
}
