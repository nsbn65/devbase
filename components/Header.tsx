'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
  { href: '/', label: 'ホーム' },
  { href: '/works', label: '制作' },
  { href: '/blog', label: 'ブログ' },
  { href: '/about', label: 'プロフィール' },
  { href: '/contact', label: 'お問い合わせ' },
] as const

export default function Header() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className="border-b bg-white/70 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="inline-flex items-center">
            <span className="text-4xl font-semibold tracking-tight text-zinc-900 md:text-6xl">
              Devbase
            </span>
          </Link>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 md:text-base">
            ブログと制作実績を同じサイトで育てていく。
          </p>

          <nav className="mt-8">
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 md:gap-x-16">
              {NAV.map((item) => {
                const active = isActive(item.href)

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={[
                        'group inline-flex flex-col items-center gap-2 text-sm font-medium transition',
                        active ? 'text-zinc-900' : 'text-zinc-600 hover:text-zinc-900',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'h-[3px] w-full rounded-full transition',
                          active ? 'bg-zinc-900' : 'bg-zinc-300 group-hover:bg-zinc-900',
                        ].join(' ')}
                      />
                      <span className="whitespace-nowrap">{item.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}
