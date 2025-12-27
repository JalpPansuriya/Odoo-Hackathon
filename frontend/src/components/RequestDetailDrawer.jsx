import StageTransitionButtons from './StageTransitionButtons.jsx';

export default function RequestDetailDrawer({ request, onClose, onUpdate }) {
  if (!request) return null;

  const handleUpdate = () => {
    onUpdate?.();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/20 flex justify-end z-40" onClick={onClose}>
      <div className="w-full max-w-md h-full bg-white shadow-2xl p-5 overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-ink">Request Detail</h2>
          <button onClick={onClose} className="text-slate-500 text-sm">Close</button>
        </div>
        <div className="space-y-3 text-sm text-slate-700">
          <p><span className="font-semibold">Subject:</span> {request.subject}</p>
          <p><span className="font-semibold">Equipment:</span> {request.equipmentName}</p>
          <p><span className="font-semibold">Technician:</span> {request.assignedTechnicianName || 'Unassigned'}</p>
          <div>
            <p className="font-semibold mb-2">Stage Actions:</p>
            <StageTransitionButtons 
              requestId={request.id}
              currentStage={request.stage}
              onUpdate={handleUpdate}
            />
          </div>
          <p><span className="font-semibold">Scheduled:</span> {request.scheduledDate || '—'}</p>
          <p><span className="font-semibold">Duration:</span> {request.durationHours || '—'} hrs</p>
          <p><span className="font-semibold">Notes:</span> {request.description || '—'}</p>
        </div>
      </div>
    </div>
  );
}
