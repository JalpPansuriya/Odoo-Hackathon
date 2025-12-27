import { useEffect, useState } from 'react';
import RequestForm from '../components/RequestForm.jsx';
import { Api } from '../services/api.js';

export default function RequestCreatePage() {
  const [equipments, setEquipments] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadEquip = async () => {
    try {
      const data = await Api.listEquipment();
      setEquipments(data);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to load equipment');
    }
  };

  useEffect(() => { loadEquip(); }, []);

  const handleSubmit = async (payload) => {
    setLoading(true);
    try {
      await Api.createRequest(payload);
      alert('Request created');
    } catch (err) {
      alert(err.message || 'Failed to create');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">New Request</p>
        <h1 className="text-4xl font-bold text-slate-900">Create Maintenance Request</h1>
        <p className="text-slate-600">Report a new maintenance issue or schedule preventive maintenance for equipment.</p>
      </div>

      {/* Form */}
      <div className="max-w-3xl card p-8">
        <RequestForm equipments={equipments} onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
