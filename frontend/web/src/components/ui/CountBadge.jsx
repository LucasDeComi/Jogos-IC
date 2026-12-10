export default function CountBadge({ count, className = "" }) {
  return (
    <span className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-(--transparent) text-xs font-semibold text-(--primary) ${className}`}>
      {count}
    </span>
  )
}
