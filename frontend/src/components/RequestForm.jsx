import { useMemo, useState } from 'react';

export default function RequestForm({ equipments = [], onSubmit, loading }) {
  const [form, setForm] = useState({
    subject: '',
    type: 'CORRECTIVE',
    equipmentId: '',
    scheduledDate: '',
    description: '',
  });

  const selectedEquipment = useMemo(
    () => equipments.find(e => String(e.id) === String(form.equipmentId)),
    [equipments, form.equipmentId],
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.subject || !form.equipmentId || !form.type) return;
    const payload = {
      subject: form.subject,
      type: form.type,
      equipmentId: Number(form.equipmentId),
      description: form.description,
      scheduledDate: form.type === 'PREVENTIVE' && form.scheduledDate ? form.scheduledDate : null,
    };
    await onSubmit?.(payload);
    setForm({ subject: '', type: 'CORRECTIVE', equipmentId: '', scheduledDate: '', description: '' });
  };

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <div>
        <label className="text-sm text-slate-600">Subject</label>
        <input
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          placeholder="e.g., Printer not responding"
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm text-slate-600">Equipment</label>
          <select
            name="equipmentId"
            value={form.equipmentId}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            required
          >
            <option value="">Select equipment</option>
            {equipments.map(eq => (
              <option key={eq.id} value={eq.id}>{eq.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm text-slate-600">Type</label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="CORRECTIVE">Corrective</option>
            <option value="PREVENTIVE">Preventive</option>
          </select>
        </div>
      </div>

      {selectedEquipment && (
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="badge bg-slate-100 text-slate-700">Category: {selectedEquipment.category || '—'}</span>
          <span className="badge bg-indigo-100 text-indigo-700">Team: {selectedEquipment.maintenanceTeamName || '—'}</span>
          <span className="badge bg-emerald-100 text-emerald-700">Default tech: {selectedEquipment.defaultTechnicianName || '—'}</span>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm text-slate-600">Scheduled Date (Preventive)</label>
          <input
            type="datetime-local"
            name="scheduledDate"
            value={form.scheduledDate}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            disabled={form.type !== 'PREVENTIVE'}
          />
        </div>
        <div>
          <label className="text-sm text-slate-600">Maintenance Team</label>
          <input
            readOnly
            value={selectedEquipment?.maintenanceTeamName || ''}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-slate-50"
            placeholder="Auto-filled"
          />
        </div>
      </div>
      <div>
        <label className="text-sm text-slate-600">Description</label>
        <textarea
          name="description"
          rows="3"
          value={form.description}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          placeholder="Add context"
        ></textarea>
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={() => setForm({ subject: '', type: 'CORRECTIVE', equipmentId: '', scheduledDate: '', description: '' })} className="px-3 py-2 text-sm rounded-lg border border-slate-200 text-slate-700">Clear</button>
        <button type="submit" disabled={loading} className="px-3 py-2 text-sm rounded-lg bg-ink text-white hover:bg-slate-900 disabled:opacity-60">{loading ? 'Saving…' : 'Create Request'}</button>
      </div>
    </form>
  );
}
