export default function SectionLabel({
  index,
  label,
}: {
  index: string
  label: string
}) {
  return (
    <div className="mb-5 flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-muted">
      <span className="font-serif text-base normal-case tracking-normal text-accent">
        {index}
      </span>
      <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
