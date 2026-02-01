import Link from 'next/link'
import Image from 'next/image'
import type { Work } from '@/lib/microcms'

export default function WorkCard({ work }: { work: Work }) {
  const tech = (work.tech ?? []).slice(0, 4)

  return (
    <Link
      href={`/works/${work.slug}`}
      className="group overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-[16/10] w-full bg-zinc-100">
        {work.thumbnail?.url ? (
          <Image
            src={work.thumbnail.url}
            alt={work.title}
            fill
            className="object-cover transition group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : null}
      </div>

      <div className="space-y-2 p-5">
        <h3 className="line-clamp-2 text-base font-semibold tracking-tight">{work.title}</h3>

        {work.description ? (
          <p className="line-clamp-2 text-sm leading-relaxed text-zinc-600">{work.description}</p>
        ) : null}

        {tech.length ? (
          <div className="flex flex-wrap gap-2 pt-1">
            {tech.map((t) => (
              <span key={t} className="rounded-full bg-zinc-100 px-2 py-1 text-xs text-zinc-700">
                {t}
              </span>
            ))}
          </div>
        ) : null}

        <div className="pt-2 text-sm font-medium text-zinc-900">
          <span className="inline-flex items-center gap-2">
            View details <span className="transition group-hover:translate-x-0.5">→</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
