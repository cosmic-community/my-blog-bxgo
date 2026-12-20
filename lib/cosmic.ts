import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic } from './cosmic-preview'
import type { Author, Category, CosmicImage, Post } from '@/types'

// Write-capable client (server-side only). Page reads use getCosmic().
export const cosmic = createBucketClient({
  bucketSlug: (process.env.COSMIC_BUCKET_SLUG || process.env.NEXT_PUBLIC_COSMIC_BUCKET_SLUG) as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Next.js signals (DYNAMIC_SERVER_USAGE from cookies(), redirects, not-found) are thrown
// as errors and must reach the framework, or it can't switch the route to dynamic rendering.
function isNextInternalError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) return false
  const digest = (error as { digest?: unknown }).digest
  return (
    typeof digest === 'string' &&
    (digest === 'DYNAMIC_SERVER_USAGE' ||
      digest === 'BAILOUT_TO_CLIENT_SIDE_RENDERING' ||
      digest.startsWith('NEXT_'))
  )
}

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function parseTags(field: unknown): string[] {
  if (Array.isArray(field)) {
    return field.map((item) => getMetafieldValue(item).trim()).filter((t) => t.length > 0)
  }
  if (typeof field === 'string') {
    return field
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
  }
  return []
}

export function imgixUrl(image: CosmicImage | undefined, params: string): string | null {
  if (!image || !image.imgix_url) return null
  return `${image.imgix_url}?${params}`
}

export function displayName(obj: Author | Category): string {
  return getMetafieldValue(obj.metadata?.name) || obj.title
}

export function formatDate(item: {
  published_at?: string | null
  created_at?: string | null
}): string {
  const raw = item.published_at || item.created_at
  if (!raw) return ''
  const date = new Date(raw)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function getDateValue(item: {
  published_at?: string | null
  modified_at?: string | null
  created_at?: string | null
}): number {
  const raw = item.published_at || item.modified_at || item.created_at
  const time = raw ? Date.parse(raw) : NaN
  return Number.isNaN(time) ? 0 : time
}

const PROPS = [
  'id',
  'slug',
  'title',
  'metadata',
  'type',
  'created_at',
  'modified_at',
  'published_at',
]

async function fetchObjects<T>(query: Record<string, unknown>): Promise<T[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const builder = client.objects.find(query).props(PROPS).depth(1)
    const response = previewToken ? await builder.status('any') : await builder
    return (response.objects ?? []) as T[]
  } catch (error) {
    if (isNextInternalError(error)) throw error
    if (hasStatus(error) && error.status === 404) return []
    console.error('Cosmic fetchObjects error:', error)
    throw new Error('Failed to fetch content from Cosmic')
  }
}

async function fetchOne<T>(type: string, slug: string): Promise<T | null> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const builder = client.objects.findOne({ type, slug }).props(PROPS).depth(1)
    const response = previewToken ? await builder.status('any') : await builder
    return (response.object ?? null) as T | null
  } catch (error) {
    if (isNextInternalError(error)) throw error
    if (hasStatus(error) && error.status === 404) return null
    console.error('Cosmic fetchOne error:', error)
    throw new Error('Failed to fetch content from Cosmic')
  }
}

function sortNewestFirst(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => getDateValue(b) - getDateValue(a))
}

export async function getPosts(): Promise<Post[]> {
  const posts = await fetchObjects<Post>({ type: 'posts' })
  return sortNewestFirst(posts)
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return fetchOne<Post>('posts', slug)
}

export async function getPostsByAuthor(authorId: string): Promise<Post[]> {
  const posts = await fetchObjects<Post>({ type: 'posts', 'metadata.author': authorId })
  return sortNewestFirst(posts)
}

export async function getPostsByCategory(categoryId: string): Promise<Post[]> {
  const posts = await fetchObjects<Post>({ type: 'posts', 'metadata.category': categoryId })
  return sortNewestFirst(posts)
}

export async function getAuthors(): Promise<Author[]> {
  return fetchObjects<Author>({ type: 'authors' })
}

export async function getAuthorBySlug(slug: string): Promise<Author | null> {
  return fetchOne<Author>('authors', slug)
}

export async function getCategories(): Promise<Category[]> {
  return fetchObjects<Category>({ type: 'categories' })
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return fetchOne<Category>('categories', slug)
}