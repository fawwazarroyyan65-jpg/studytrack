function StatCard({ label, value, tone = 'blue' }) {
  const tones = {
    blue: 'bg-blue-50 text-blue-800',
    green: 'bg-emerald-50 text-emerald-800',
    amber: 'bg-amber-50 text-amber-800',
  }

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p
        className={`mt-3 inline-flex min-w-16 items-center justify-center rounded-lg px-3 py-2 text-3xl font-bold ${tones[tone]}`}
      >
        {value}
      </p>
    </article>
  )
}

export default StatCard
