import StatusPill from './StatusPill.jsx';
import StageTransitionButtons from './StageTransitionButtons.jsx';
import { Api } from '../services/api.js';

export default function RequestList({ requests, onUpdate }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-slate-500 border-b border-slate-200">
            <th className="py-2 pr-4">Subject</th>
            <th className="py-2 pr-4">Equipment</th>
            <th className="py-2 pr-4">Category</th>
            <th className="py-2 pr-4">Stage</th>
            <th className="py-2 pr-4">Technician</th>
            <th className="py-2 pr-4">Type</th>
            <th className="py-2 pr-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {requests.map(req => (
            <tr key={req.id} className="text-slate-800">
              <td className="py-2 pr-4 font-semibold">{req.subject}</td>
              <td className="py-2 pr-4">{req.equipmentName}</td>
              <td className="py-2 pr-4 text-slate-600">{req.equipmentCategory}</td>
              <td className="py-2 pr-4"><StatusPill stage={req.stage} /></td>
              <td className="py-2 pr-4 text-slate-600">{req.assignedTechnicianName || 'Unassigned'}</td>
              <td className="py-2 pr-4 text-slate-600">{req.type}</td>
              <td className="py-2 pr-4">
                <div className="flex items-center gap-2">
                  <StageTransitionButtons 
                    requestId={req.id}
                    currentStage={req.stage}
                    onUpdate={onUpdate}
                  />
                  {req.stage === 'NEW' && (
                    <button
                      className="px-3 py-1 text-xs rounded bg-indigo-600 text-white hover:bg-indigo-700"
                      onClick={async () => {
                        try {
                          const updated = await Api.allocateIfFree(req.id);
                          onUpdate && onUpdate(updated);
                        } catch (err) {
                          alert(err.response?.data?.message || 'Team is busy');
                        }
                      }}
                    >
                      Start if Free
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
