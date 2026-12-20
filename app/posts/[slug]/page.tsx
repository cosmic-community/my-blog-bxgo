// app/posts/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getPostBySlug,
  getPostsByCategory,
  getMetafieldValue,
  parseTags,
  imgixUrl,
  formatDate,
} from '@/lib/cosmic'
import CategoryBadge from '@/components/CategoryBadge'
import TagChips from '@/components/TagChips'
import AuthorCard from '@/components/AuthorCard'
import PostCard from '@/components/PostCard'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Post not found' }

  const description = getMetafieldValue(post.metadata?.excerpt)
  const image = imgixUrl(post.metadata?.featured_image, 'w=1200&h=630&fit=crop&auto=format,compress')

  return {
    title: post.title,
    description,
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      images: image ? [image] : [],
    },
    other: {
      'cosmic-context': JSON.stringify({ object_id: post.id, object_type: 'posts' }),
    },
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const category = post.metadata?.category
  const author = post.metadata?.author
  const tags = parseTags(post.metadata?.tags)
  const content = getMetafieldValue(post.metadata?.content)
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const image = imgixUrl(post.metadata?.featured_image, 'w=2000&h=1000&fit=crop&auto=format,compress')

  const related = category
    ? (await getPostsByCategory(category.id)).filter((p) => p.id !== post.id).slice(0, 3)
    : []

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav className="mb-6 text-sm text-ocean-600">
        <Link href="/posts" className="hover:underline">
          ← All posts
        </Link>
      </nav>

      {category && (
        <div className="mb-4">
          <CategoryBadge category={category} />
        </div>
      )}

      <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
      {excerpt && <p className="mt-4 text-xl text-ocean-700">{excerpt}</p>}

      <div className="mt-6 flex items-center gap-3 text-sm text-ocean-600">
        {author && (
          <Link href={`/authors/${author.slug}`} className="font-semibold hover:underline">
            By {getMetafieldValue(author.metadata?.name) || author.title}
          </Link>
        )}
        <span aria-hidden="true">·</span>
        <time>{formatDate(post)}</time>
      </div>

      {image && (
        <img
          src={image}
          alt={post.title}
          width={1000}
          height={500}
          className="mt-8 aspect-[2/1] w-full rounded-2xl object-cover shadow-lg"
        />
      )}

      {content && (
        <div
          className="prose prose-lg prose-slate mt-10 max-w-none prose-a:text-ocean-600 prose-headings:font-display"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}

      {tags.length > 0 && (
        <div className="mt-10">
          <TagChips tags={tags} />
        </div>
      )}

      {author && (
        <div className="mt-12">
          <AuthorCard author={author} showBio />
        </div>
      )}

      {related.length > 0 && (
        <section className="mt-16 border-t border-sand-200 pt-10">
          <h2 className="mb-6 font-display text-2xl font-bold">More from this category</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <PostCard key={item.id} post={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}