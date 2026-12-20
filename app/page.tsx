import Link from 'next/link'
import { getPosts, getCategories, displayName } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function HomePage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])
  const featured = posts[0]
  const latest = posts.slice(1, 7)

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-ocean-900 via-ocean-700 to-ocean-500 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-ocean-100">
            Surf travel journal
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">
            Chasing swells, one coastline at a time.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ocean-100">
            Stories, spot guides and travel notes from surfers who live for the next set.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/posts"
              className="rounded-full bg-coral-500 px-6 py-3 font-semibold text-white transition hover:bg-coral-600"
            >
              Read the latest
            </Link>
            <Link
              href="/categories"
              className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Browse categories
            </Link>
          </div>
        </div>
        <svg
          className="absolute bottom-0 left-0 w-full text-sand-50"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,40 C240,80 480,0 720,30 C960,60 1200,70 1440,30 L1440,80 L0,80 Z"
          />
        </svg>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {categories.length > 0 && (
          <div className="mb-12 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm font-semibold text-ocean-700">Explore:</span>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="rounded-full border border-ocean-200 bg-white px-4 py-1.5 text-sm font-medium text-ocean-700 transition hover:bg-ocean-100"
              >
                {displayName(category)}
              </Link>
            ))}
          </div>
        )}

        {!featured ? (
          <p className="rounded-2xl bg-white p-10 text-center text-ocean-700">
            No posts yet. Publish your first story in Cosmic to see it here.
          </p>
        ) : (
          <>
            <h2 className="mb-6 font-display text-2xl font-bold">Featured story</h2>
            <PostCard post={featured} variant="featured" />

            {latest.length > 0 && (
              <>
                <div className="mb-6 mt-16 flex items-end justify-between">
                  <h2 className="font-display text-2xl font-bold">Latest posts</h2>
                  <Link href="/posts" className="text-sm font-semibold text-ocean-600 hover:underline">
                    View all →
                  </Link>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {latest.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </>
  )
}