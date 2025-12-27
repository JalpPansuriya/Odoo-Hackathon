export default function TeamList({ teams = [], onSelect }) {
  if (!teams.length) {
    return <p className="text-sm text-slate-500">No teams yet.</p>;
  }

  return (
    <div className="space-y-3 text-sm">
      {teams.map(team => (
        <div
          key={team.id}
          className="border border-slate-200 rounded-lg p-3 bg-white shadow-sm hover:border-slate-300 hover:shadow cursor-pointer"
          onClick={() => onSelect && onSelect(team)}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-ink">{team.name}</p>
              <p className="text-xs text-slate-600">Specialization: {team.specialization || '—'}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-1 text-xs rounded ${team.busy ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                {team.busy ? 'Busy' : 'Free'}
              </span>
              <button
                type="button"
                className="px-2 py-1 text-xs rounded bg-blue-600 text-white hover:bg-blue-700"
                onClick={(e) => { e.stopPropagation(); onSelect && onSelect(team); }}
              >
                View
              </button>
            </div>
          </div>
          {team.members?.length ? (
            <p className="text-xs text-slate-600 mt-2">{team.members.map(m => m.name).join(', ')}</p>
          ) : (
            <p className="text-xs text-slate-500 mt-2">No members listed.</p>
          )}
        </div>
      ))}
    </div>
  );
}
