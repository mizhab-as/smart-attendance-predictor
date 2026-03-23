function FieldInput({ id, label, value, onChange, max }) {
  return (
    <label className="group flex flex-col gap-2">
      <span className="text-xs uppercase tracking-[0.16em] text-slate-300/90">{label}</span>
      <input
        id={id}
        type="number"
        min="0"
        max={max}
        value={value}
        onChange={onChange}
        className="h-12 rounded-xl border border-white/10 bg-slate-900/80 px-4 text-lg font-semibold text-slate-100 outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/20"
      />
    </label>
  )
}

export default FieldInput
