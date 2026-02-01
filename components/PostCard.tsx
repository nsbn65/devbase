import Link from 'next/link'
import Image from 'next/image'
import type { Post } from '@/lib/microcms'

export default function PostCard({ post }: { post: Post }) {
  const date = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('ja-JP') : ''
  const summary = post.summary?.trim() || ''
  const category = post.category

  return (
    <article className="group relative overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[16/9] w-full bg-zinc-100">
        {post.eyecatch?.url ? (
          <Image
            src={post.eyecatch.url}
            alt={post.title}
            fill
            className="object-cover transition group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : null}
      </div>

      <div className="space-y-2 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600">
          {category?.name && category?.slug ? (
            <Link
              href={`/blog/category/${category.slug}`}
              className="relative z-10 rounded-full bg-zinc-100 px-2 py-1 hover:bg-zinc-200"
            >
              {category.name}
            </Link>
          ) : null}
          {date ? <span>{date}</span> : null}
        </div>

        <h3 className="line-clamp-2 text-base font-semibold tracking-tight">
          <Link href={`/blog/${post.slug}`} className="relative z-10">
            {post.title}
          </Link>
        </h3>

        {summary ? (
          <p className="line-clamp-2 text-sm leading-relaxed text-zinc-600">{summary}</p>
        ) : null}

        <div className="pt-2 text-sm font-medium text-zinc-900">
          <Link href={`/blog/${post.slug}`} className="relative z-10 inline-flex items-center gap-2">
            Read more <span className="transition group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>

      <Link href={`/blog/${post.slug}`} aria-label={post.title} className="absolute inset-0" />
    </article>
  )
}
