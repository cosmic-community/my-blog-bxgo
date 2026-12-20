import { parseTags } from '@/lib/cosmic'

interface TagChipsProps {
  tags?: string[] | string
  className?: string
}

export default function TagChips({ tags, className = '' }: TagChipsProps) {
  const list = parseTags(tags)

  if (list.length === 0) {
    return null
  }

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {list.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
        >
          #{tag}
        </li>
      ))}
    </ul>
  )
}