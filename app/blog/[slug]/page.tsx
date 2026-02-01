import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/microcms'


export const revalidate = 300

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post || post.noindex) return { title: 'Not found' }

  const title = post.title
  const description = post.summary?.trim() || ''
  const images = post.eyecatch?.url ? [{ url: post.eyecatch.url }] : undefined

  return {
    title,
    description,
    robots: post.noindex ? 'noindex' : 'index,follow',
    openGraph: { title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post || post.noindex) notFound()

  const date = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('ja-JP') : ''
  const category = post.category?.name ?? ''
  const tags = post.tags ?? []
  const categoryName = post.category?.name ?? ''
  const categorySlug = post.category?.slug ?? ''

  return (
    <main className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/blog"
            className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
          >
            ← Blog
          </Link>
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
        </div>

        <header className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600">
            {categoryName && categorySlug ? (
              <Link
                href={`/blog/category/${categorySlug}`}
                className="rounded-full bg-zinc-100 px-2 py-1 hover:bg-zinc-200"
              >
                {categoryName}
              </Link>
            ) : null}
            {date ? <span>{date}</span> : null}
          </div>

          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{post.title}</h1>

          {post.summary ? (
            <p className="text-sm leading-relaxed text-zinc-600 md:text-base">{post.summary}</p>
          ) : null}

          {tags.length ? (
            <div className="flex flex-wrap gap-2 pt-1">
              {tags.map((t) => (
              <Link
                key={t.id}
                href={`/blog/tag/${t.slug}`}
                className="rounded-full bg-white px-2 py-1 text-xs text-zinc-700 ring-1 ring-zinc-200 hover:bg-zinc-50"
              >
                {t.name}
              </Link>
            ))}
            </div>
          ) : null}
        </header>

        {post.eyecatch?.url ? (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-zinc-100">
            <Image
              src={post.eyecatch.url}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        ) : null}

        <article
          className="rich mt-10 rounded-2xl border bg-white p-6 md:p-8"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </main>
  )
}
