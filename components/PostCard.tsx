import Link from 'next/link'
import type { Post } from '@/types'
import { displayName, formatDate, getMetafieldValue, imgixUrl } from '@/lib/cosmic'

interface PostCardProps {
  post: Post
  className?: string
  variant?: 'default' | 'featured'
}

export default function PostCard({ post, className = '', variant = 'default' }: PostCardProps) {
  if (!post || !post.slug) {
    return null
  }

  const image = imgixUrl(post.metadata?.featured_image, 'w=1200&h=700&fit=crop&auto=format,compress')
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const category = post.metadata?.category
  const author = post.metadata?.author
  const date = formatDate(post)

  return (
    <article
      className={`group flex ${variant === 'featured' ? 'md:flex-row' : 'flex-col'} flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg ${className}`}
    >
      <Link href={`/posts/${post.slug}`} className="block overflow-hidden bg-slate-100">
        {image ? (
          <img
            src={image}
            alt={post.title}
            width={600}
            height={350}
            className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-52 w-full items-center justify-center bg-sky-100 text-4xl">🏄</div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {category && (
          <span className="mb-2 text-xs font-semibold uppercase tracking-wide text-sky-600">
            {displayName(category)}
          </span>
        )}
        <h3 className="text-xl font-bold text-slate-900">
          <Link href={`/posts/${post.slug}`} className="hover:text-sky-600">
            {post.title}
          </Link>
        </h3>
        {excerpt && <p className="mt-2 line-clamp-3 text-sm text-slate-600">{excerpt}</p>}
        <div className="mt-auto flex items-center justify-between pt-4 text-xs text-slate-500">
          <span>{author ? `By ${displayName(author)}` : ''}</span>
          {date && <span>{date}</span>}
        </div>
      </div>
    </article>
  )
}