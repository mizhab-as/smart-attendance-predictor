function StatCard({ title, value, subtitle, tone = 'neutral' }) {
  const toneClasses = {
    neutral: 'from-slate-800/80 to-slate-900/60 border-slate-100/10',
    safe: 'from-emerald-900/50 to-emerald-950/40 border-emerald-300/20',
    warn: 'from-amber-900/50 to-amber-950/40 border-amber-300/20',
    danger: 'from-rose-900/50 to-rose-950/40 border-rose-300/20',
  }

  return (
    <article
      className={`rounded-2xl border bg-gradient-to-br p-4 shadow-lg backdrop-blur-md transition-all duration-300 sm:p-5 ${toneClasses[tone]}`}
    >
      <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">{title}</p>
      <p className="mt-3 text-3xl font-bold text-white sm:text-4xl">{value}</p>
      <p className="mt-2 text-sm text-slate-300">{subtitle}</p>
    </article>
  )
}

export default StatCard
