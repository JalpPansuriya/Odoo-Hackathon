import { useEffect, useMemo, useState } from 'react';
import KanbanBoard from '../components/KanbanBoard.jsx';
import StatCard from '../components/StatCard.jsx';
import RequestDetailDrawer from '../components/RequestDetailDrawer.jsx';
import { Api } from '../services/api.js';

export default function KanbanPage() {
  const [board, setBoard] = useState({});
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const stageCounts = useMemo(() => ({
    NEW: board.NEW?.length || 0,
    IN_PROGRESS: board.IN_PROGRESS?.length || 0,
    REPAIRED: board.REPAIRED?.length || 0,
    SCRAP: board.SCRAP?.length || 0,
  }), [board]);

  const load = async () => {
    setLoading(true);
    try {
      const kb = await Api.getKanban();
      setBoard(kb.board || {});
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to load kanban');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleStageChange = async (id, stage) => {
    await Api.updateStage(id, { stage });
    await load();
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Kanban Board</p>
        <h1 className="text-4xl font-bold text-slate-900">Maintenance Workflow</h1>
        <p className="text-slate-600">Drag and drop requests to update their status, or click to view details.</p>
      </div>

      {/* Status Summary */}
      <div className="grid gap-3 md:grid-cols-4">
        <StatCard label="New" value={stageCounts.NEW} tone="neutral" />
        <StatCard label="In Progress" value={stageCounts.IN_PROGRESS} tone="info" />
        <StatCard label="Repaired" value={stageCounts.REPAIRED} tone="success" />
        <StatCard label="Scrap" value={stageCounts.SCRAP} tone="muted" />
      </div>

      {/* Kanban Board */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Board</h2>
          {loading && <span className="text-xs text-slate-500">Loading…</span>}
        </div>
        <KanbanBoard board={board} onStageChange={handleStageChange} onSelect={setSelected} />
      </div>
      <RequestDetailDrawer 
        request={selected} 
        onClose={() => setSelected(null)} 
        onUpdate={load}
      />
    </div>
  );
}
