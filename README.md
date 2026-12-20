# My Blog: Surf Travel Journal
![App Preview](https://imgix.cosmicjs.com/9f1d0ee0-fcc3-11f1-b436-ede038c3e133-autopilot-photo-1502680390469-be75c86b636f-1797805254339.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A clean, modern surf travel blog built with Next.js 16, Tailwind CSS and [Cosmic](https://www.cosmicjs.com). Browse stories from the lineup by post, author or category.

## Features
- Homepage with a featured story and the latest posts
- Posts listing, plus post pages with rich-text content, featured image, author, category and tag chips
- Author directory and author profile pages
- Category directory and category pages
- Related posts on each post page
- SEO metadata and Open Graph tags on every page
- Responsive layout with imgix-optimized images
- Server-side Cosmic data fetching (no keys exposed to the browser)

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b28549d727549a7f006087f&clone_repository=6b285ea6727549a7f0060e34)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
>
> User instructions: A surf travel blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A clean, modern blog website for "My Blog" (surf-themed content). Pages: a homepage featuring latest posts, a posts listing page, individual post pages rendering rich-text content with featured image, author and category, tag chips, author profile pages, and category pages. Uses existing Cosmic content types: posts (excerpt, content, featured_image, author, category, tags), authors (name, bio, avatar), categories (name, description). Responsive, fast, and SEO-friendly.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies
- [Next.js 16](https://nextjs.org) (App Router, Server Components)
- React 19
- TypeScript (strict)
- Tailwind CSS with the Typography plugin
- [Cosmic](https://www.cosmicjs.com/docs) SDK

## Getting Started

### Prerequisites
- [Bun](https://bun.sh)
- A Cosmic bucket with the `posts`, `authors` and `categories` object types

### Installation
```bash
bun install
```
Set these environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`. Then run:
```bash
bun run dev
```

## Cosmic SDK Examples
```typescript
const { cosmic } = await getCosmic()
const { objects } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration
All reads go through `lib/cosmic.ts`. Connected objects (author, category) are resolved with `depth(1)`. Empty results (404) are handled gracefully. Posts are filtered by author or category using object ids. See the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options
- **Vercel**: import the repository and add the three Cosmic environment variables in the project settings.
- **Netlify**: use the Next.js runtime and set the same environment variables.
<!-- README_END -->