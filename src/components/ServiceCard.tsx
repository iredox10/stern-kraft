export function ServiceCard({ title, description, icon }: { title: string, description: string, icon: React.ReactNode }) {
  return (
    <div className="feature-card rounded-2xl p-8 flex flex-col items-start gap-4">
      <div className="p-3 bg-[var(--lagoon)]/10 text-[var(--lagoon-deep)] rounded-xl border border-[var(--lagoon)]/20">
        {icon}
      </div>
      <h3 className="font-bold text-xl text-[var(--sea-ink)]">{title}</h3>
      <p className="text-[var(--sea-ink-soft)] leading-relaxed">
        {description}
      </p>
    </div>
  )
}
