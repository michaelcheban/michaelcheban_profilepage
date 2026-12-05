export function SectionLabel({
  id,
  children,
}: {
  id: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-4">
      <h2
        id={id}
        className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
      >
        {children}
      </h2>
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
    </div>
  )
}
