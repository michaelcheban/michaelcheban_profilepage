export function Hero() {
  return (
    <header className="flex flex-col gap-5">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
        Computer Science Student
      </p>
      <h1 className="text-balance text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
        Michael Cheban
      </h1>
      <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
        Studying Computer Science at the College of Western Idaho, with an
        interest in software development, programming, computer systems, and
        technology.
      </p>
    </header>
  )
}
