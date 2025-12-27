import { format, isBefore, parseISO } from 'date-fns';

export default function CalendarView({ requests }) {
  const sorted = [...requests].sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate));
  return (
    <div className="space-y-2">
      {sorted.length === 0 && <p className="text-sm text-slate-500">No preventive work scheduled.</p>}
      {sorted.map(req => {
        const overdue = req.scheduledDate && isBefore(parseISO(req.scheduledDate), new Date());
        return (
          <div key={req.id} className="border border-slate-200 rounded-lg p-3 bg-white shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm text-ink">{req.subject}</p>
                <p className="text-xs text-slate-600">{req.equipmentName}</p>
              </div>
              <span className={`badge ${overdue ? 'bg-rose-100 text-rose-700' : 'bg-emerald-50 text-emerald-700'}`}>
                {req.scheduledDate ? format(new Date(req.scheduledDate), 'dd MMM, HH:mm') : 'Not scheduled'}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
