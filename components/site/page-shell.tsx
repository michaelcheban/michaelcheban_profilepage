export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <main className="flex flex-1 justify-center px-6 pb-16 pt-10 sm:pb-24 sm:pt-16">
      <div className="flex w-full max-w-xl flex-col gap-14 sm:gap-16">
        <header className="flex flex-col gap-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {eyebrow}
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        </header>
        {children}
      </div>
    </main>
  )
}
