function StatusPill({ label, hint, tone }) {
  const toneClasses = {
    safe: 'border-emerald-300/30 bg-emerald-400/10 text-emerald-200',
    warn: 'border-amber-300/30 bg-amber-400/10 text-amber-200',
    danger: 'border-rose-300/30 bg-rose-400/10 text-rose-200',
  }

  return (
    <div className={`inline-flex max-w-full flex-col rounded-xl border px-4 py-3 backdrop-blur-sm transition-all duration-300 ${toneClasses[tone]}`}>
      <span className="text-xs uppercase tracking-[0.18em]">Status</span>
      <span className="mt-1 text-lg font-semibold">{label}</span>
      <span className="mt-1 text-sm opacity-90">{hint}</span>
    </div>
  )
}

export default StatusPill
