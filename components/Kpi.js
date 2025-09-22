export default function Kpi({ label, value, suffix, icon }){
  return (
    <div className="flex items-center gap-2 bg-white/70 dark:bg-white/10 backdrop-blur px-4 py-3 rounded-lg border border-white/10">
      <div>{icon}</div>
      <div>
        <div className="text-xs text-slate-700 dark:text-slate-300">{label}</div>
        <div className="font-bold text-slate-900 dark:text-white">{value} {suffix}</div>
      </div>
    </div>
  )
}
