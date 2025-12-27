const tones = {
  neutral: {
    bg: 'bg-slate-50',
    text: 'text-slate-900',
    ring: 'ring-slate-200',
  },
  info: {
    bg: 'bg-accentSoft',
    text: 'text-accent',
    ring: 'ring-indigo-100',
  },
  success: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    ring: 'ring-emerald-100',
  },
  muted: {
    bg: 'bg-slate-100',
    text: 'text-slate-500',
    ring: 'ring-slate-200',
  },
};

export default function StatCard({ label, value, tone = 'neutral' }) {
  const t = tones[tone] || tones.neutral;
  return (
    <div className={`card p-4 ring-1 ${t.ring}`}>
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`text-3xl font-semibold mt-2 ${t.text}`}>{value}</p>
      <div className={`mt-3 h-1 rounded-full ${t.bg}`}></div>
    </div>
  );
}
