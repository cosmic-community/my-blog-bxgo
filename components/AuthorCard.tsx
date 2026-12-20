import Link from 'next/link'
import type { Author } from '@/types'
import { displayName, getMetafieldValue, imgixUrl } from '@/lib/cosmic'

interface AuthorCardProps {
  author: Author
  className?: string
  showBio?: boolean
}

export default function AuthorCard({ author, className = '', showBio = true }: AuthorCardProps) {
  if (!author || !author.slug) {
    return null
  }

  const avatar = imgixUrl(author.metadata?.avatar, 'w=200&h=200&fit=crop&auto=format,compress')
  const bio = getMetafieldValue(author.metadata?.bio)
  const name = displayName(author)

  return (
    <div
      className={`flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}
    >
      {avatar ? (
        <img
          src={avatar}
          alt={name}
          width={80}
          height={80}
          className="h-20 w-20 flex-shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-sky-100 text-2xl">
          🏄
        </div>
      )}
      <div>
        <h3 className="text-lg font-bold text-slate-900">
          <Link href={`/authors/${author.slug}`} className="hover:text-sky-600">
            {name}
          </Link>
        </h3>
        {showBio && bio && <p className="mt-1 text-sm text-slate-600">{bio}</p>}
      </div>
    </div>
  )
}