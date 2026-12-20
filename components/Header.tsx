import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <span aria-hidden="true">🌊</span>
          <span>Surf Travel Journal</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-sky-600">
            Home
          </Link>
          <Link href="/posts" className="hover:text-sky-600">
            Posts
          </Link>
          <Link href="/authors" className="hover:text-sky-600">
            Authors
          </Link>
        </nav>
      </div>
    </header>
  )
}