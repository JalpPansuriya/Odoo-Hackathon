const stageTone = {
  NEW: 'bg-slate-100 text-slate-700',
  IN_PROGRESS: 'bg-blue-100 text-blue-700',
  REPAIRED: 'bg-emerald-100 text-emerald-700',
  SCRAP: 'bg-rose-100 text-rose-700',
};

export default function StatusPill({ stage }) {
  return (
    <span className={`badge ${stageTone[stage] || 'bg-slate-100 text-slate-700'}`}>
      {stage.replace('_', ' ')}
    </span>
  );
}
