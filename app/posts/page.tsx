import type { Metadata } from 'next'
import { getPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export const metadata: Metadata = {
  title: 'All Posts',
  description: 'Every surf travel story, guide and gear note on My Blog.',
}

export default async function PostsPage() {
  const posts = await getPosts()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-bold">All posts</h1>
      <p className="mt-2 text-ocean-700">Fresh from the lineup, newest first.</p>

      {posts.length === 0 ? (
        <p className="mt-10 rounded-2xl bg-white p-10 text-center text-ocean-700">
          No posts found.
        </p>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}