type PageHeaderProps = {
  eyebrow: string
  title: string
  copy: string
}

export function PageHeader({ eyebrow, title, copy }: PageHeaderProps) {
  return (
    <section className="bg-[var(--color-near-black)] px-4 py-16 text-white md:px-6 md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase text-[var(--color-gold)]">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-black leading-[0.95] md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">{copy}</p>
      </div>
    </section>
  )
}
