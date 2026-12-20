import type { Metadata } from 'next'
import { getAuthors } from '@/lib/cosmic'
import AuthorCard from '@/components/AuthorCard'

export const metadata: Metadata = {
  title: 'Authors',
  description: 'Meet the surfers and travellers behind My Blog.',
}

export default async function AuthorsPage() {
  const authors = await getAuthors()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-bold">Authors</h1>
      <p className="mt-2 text-ocean-700">The crew behind the stories.</p>

      {authors.length === 0 ? (
        <p className="mt-10 rounded-2xl bg-white p-10 text-center text-ocean-700">
          No authors found.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => (
            <AuthorCard key={author.id} author={author} showBio />
          ))}
        </div>
      )}
    </div>
  )
}