import type { Category } from '@/types'
import { displayName } from '@/lib/cosmic'

interface CategoryBadgeProps {
  category?: Category
  className?: string
}

export default function CategoryBadge({ category, className = '' }: CategoryBadgeProps) {
  if (!category) {
    return null
  }

  return (
    <span
      className={`inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-700 ${className}`}
    >
      {displayName(category)}
    </span>
  )
}