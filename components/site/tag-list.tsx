export function TagList({
  items,
  label,
}: {
  items: readonly string[]
  label?: string
}) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
