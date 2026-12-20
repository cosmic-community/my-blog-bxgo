export interface CosmicImage {
  url: string
  imgix_url: string
}

interface CosmicBase {
  id: string
  slug: string
  title: string
  type: string
  created_at?: string | null
  modified_at?: string | null
  published_at?: string | null
}

export interface Author extends CosmicBase {
  metadata?: {
    name?: unknown
    bio?: unknown
    avatar?: CosmicImage
  }
}

export interface Category extends CosmicBase {
  metadata?: {
    name?: unknown
    description?: unknown
  }
}

export interface Post extends CosmicBase {
  metadata?: {
    excerpt?: unknown
    content?: unknown
    featured_image?: CosmicImage
    author?: Author
    category?: Category
    tags?: unknown
  }
}
