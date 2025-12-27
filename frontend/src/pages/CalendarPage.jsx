import { useEffect, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Api } from '../services/api.js';
import RequestForm from '../components/RequestForm.jsx';

export default function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [prefillDate, setPrefillDate] = useState('');

  const loadData = async () => {
    try {
      const [cal, eq] = await Promise.all([
        Api.getCalendar(),
        Api.listEquipment(),
      ]);
      setEvents(
        cal.map(ev => ({
          id: ev.id,
          title: ev.subject,
          start: ev.scheduledDate,
          extendedProps: ev,
        })),
      );
      setEquipments(eq);
    } catch (err) {
      alert(err.message || 'Failed to load calendar');
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleDateClick = (info) => {
    setPrefillDate(info.dateStr);
    setShowForm(true);
  };

  const handleCreate = async (payload) => {
    await Api.createRequest({ ...payload, type: 'PREVENTIVE' });
    setShowForm(false);
    await loadData();
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Calendar</p>
        <h1 className="text-4xl font-bold text-slate-900">Preventive Maintenance Schedule</h1>
        <p className="text-slate-600">Plan and schedule preventive maintenance activities by clicking on any date.</p>
      </div>

      {/* Calendar */}
      <div className="card p-6 space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">Schedule</h2>
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        events={events}
        dateClick={handleDateClick}
        height="auto"
      />
      {showForm && (
        <div className="fixed inset-0 bg-black/30 z-40 flex items-center justify-center" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-xl shadow-xl p-5 w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-ink">Schedule Preventive</h2>
              <button onClick={() => setShowForm(false)} className="text-sm text-slate-500">Close</button>
            </div>
            <RequestForm
              equipments={equipments}
              onSubmit={(payload) => handleCreate({ ...payload, scheduledDate: prefillDate })}
              loading={false}
            />
          </div>
        </div>
      )}
    </div>
    </div>
  );
}
