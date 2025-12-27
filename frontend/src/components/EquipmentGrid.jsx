function EquipmentCard({ item, onSmartClick, onViewClick }) {
  return (
    <div
      onClick={() => onViewClick?.(item)}
      className="border border-slate-200 rounded-xl p-3 bg-white shadow-sm hover:shadow-md hover:border-blue-300 cursor-pointer transition"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-sm text-ink">{item.name}</p>
          <p className="text-xs text-slate-600">{item.category} · {item.department}</p>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSmartClick?.(item.id);
          }}
          className="badge bg-accentSoft text-accent border border-indigo-100"
          title="Open maintenance requests for this equipment"
        >
          Maintenance • {item.openRequestCount ?? 0}
        </button>
      </div>
      <div className="mt-2 text-xs text-slate-600 space-y-1">
        <p>Location: {item.location}</p>
        <p>Owner: {item.ownerName || '—'}</p>
        <p>Team: {item.maintenanceTeamName}</p>
      </div>
    </div>
  );
}

export default function EquipmentGrid({ equipment, onSmartClick, onViewClick }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {equipment.map(item => (
        <EquipmentCard key={item.id} item={item} onSmartClick={onSmartClick} onViewClick={onViewClick} />
      ))}
    </div>
  );
}
