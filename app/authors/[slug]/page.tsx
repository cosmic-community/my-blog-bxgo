// app/authors/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAuthorBySlug, getPostsByAuthor, getMetafieldValue, imgixUrl, displayName } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)
  if (!author) return { title: 'Author not found' }

  return {
    title: displayName(author),
    description: getMetafieldValue(author.metadata?.bio).slice(0, 160),
    other: {
      'cosmic-context': JSON.stringify({ object_id: author.id, object_type: 'authors' }),
    },
  }
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)
  if (!author) notFound()

  const posts = await getPostsByAuthor(author.id)
  const name = displayName(author)
  const bio = getMetafieldValue(author.metadata?.bio)
  const avatar = imgixUrl(author.metadata?.avatar, 'w=400&h=400&fit=crop&auto=format,compress')

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="flex flex-col items-center gap-6 rounded-3xl bg-white p-8 text-center shadow-sm sm:flex-row sm:text-left">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            width={160}
            height={160}
            className="h-40 w-40 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-40 w-40 items-center justify-center rounded-full bg-ocean-100 font-display text-5xl font-bold text-ocean-600">
            {name.charAt(0)}
          </div>
        )}
        <div>
          <h1 className="font-display text-4xl font-bold">{name}</h1>
          {bio && <p className="mt-3 max-w-2xl text-lg text-ocean-700">{bio}</p>}
        </div>
      </header>

      <h2 className="mb-6 mt-12 font-display text-2xl font-bold">
        Posts by {name} ({posts.length})
      </h2>
      {posts.length === 0 ? (
        <p className="rounded-2xl bg-white p-10 text-center text-ocean-700">
          No posts from this author yet.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}