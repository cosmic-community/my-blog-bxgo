import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row">
        <p>© {year} Surf Travel Journal. Chasing waves around the world.</p>
        <nav className="flex gap-4">
          <Link href="/posts" className="hover:text-sky-600">
            Posts
          </Link>
          <Link href="/authors" className="hover:text-sky-600">
            Authors
          </Link>
        </nav>
      </div>
    </footer>
  )
}