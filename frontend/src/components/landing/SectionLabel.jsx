function SectionLabel({ number, children }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.12em] text-muted">
      <span className="text-accent">{number}</span>
      <span>{children}</span>
    </div>
  )
}

export default SectionLabel
