import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import StatusPill from './StatusPill.jsx';

const columns = [
  { key: 'NEW', label: 'New' },
  { key: 'IN_PROGRESS', label: 'In Progress' },
  { key: 'REPAIRED', label: 'Repaired' },
  { key: 'SCRAP', label: 'Scrap' },
];

export default function KanbanBoard({ board = {}, onStageChange, onSelect }) {
  const handleDragEnd = (result) => {
    const { destination, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === result.source.droppableId) return;
    onStageChange?.(draggableId, destination.droppableId);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {columns.map(col => {
          const items = board[col.key] || [];
          return (
            <Droppable droppableId={col.key} key={col.key}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3 min-h-[260px] flex flex-col"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-semibold text-ink">{col.label}</p>
                    <span className="text-xs text-slate-500">{items.length}</span>
                  </div>
                  <div className="space-y-2 flex-1">
                    {items.map((req, index) => (
                      <Draggable draggableId={String(req.id)} index={index} key={req.id}>
                        {(dragProvided) => (
                          <article
                            ref={dragProvided.innerRef}
                            {...dragProvided.draggableProps}
                            {...dragProvided.dragHandleProps}
                            onClick={() => onSelect?.(req)}
                            className="rounded-lg bg-white border border-slate-200 p-3 shadow-sm cursor-grab active:cursor-grabbing"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <p className="font-semibold text-sm text-ink line-clamp-2">{req.subject}</p>
                              <StatusPill stage={req.stage} />
                            </div>
                            <p className="text-xs text-slate-600">{req.equipmentName}</p>
                            <p className="text-[11px] text-slate-500">{req.equipmentCategory}</p>
                            <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
                              <span>{req.assignedTechnicianName || 'Unassigned'}</span>
                              {req.overdue && <span className="badge bg-rose-100 text-rose-700">Overdue</span>}
                            </div>
                          </article>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                </div>
              )}
            </Droppable>
          );
        })}
      </div>
    </DragDropContext>
  );
}
