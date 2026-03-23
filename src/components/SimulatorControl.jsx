function SimulatorControl({ label, value, onChange, max = 20 }) {
  return (
    <label className="flex flex-col gap-3 rounded-xl border border-white/10 bg-slate-900/60 p-4 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-200">{label}</span>
        <span className="rounded-md bg-slate-800/80 px-2 py-1 text-sm font-semibold text-cyan-200">{value}</span>
      </div>
      <input
        type="range"
        min="0"
        max={max}
        value={value}
        onChange={onChange}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-cyan-300"
      />
    </label>
  )
}

export default SimulatorControl
