export function DetailList({
  items,
}: {
  items: ReadonlyArray<{ term: string; detail: string }>
}) {
  return (
    <dl className="flex flex-col">
      {items.map(({ term, detail }) => (
        <div
          key={term}
          className="flex flex-col gap-0.5 border-b border-border py-4 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
        >
          <dt className="text-sm font-medium text-foreground">{term}</dt>
          <dd className="font-mono text-sm text-muted-foreground">{detail}</dd>
        </div>
      ))}
    </dl>
  )
}
