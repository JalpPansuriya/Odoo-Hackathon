import { useEffect, useState } from 'react';
import api, { Api } from '../services/api';

export default function TeamDetailModal({ teamId, isOpen, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [actionMsg, setActionMsg] = useState('');

  useEffect(() => {
    if (isOpen && teamId) {
      load();
    }
  }, [isOpen, teamId]);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/maintenance-teams/${teamId}/details`);
      setDetails(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load team details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    setError('');
    setActionMsg('');

    if (!memberEmail.trim()) {
      setError('Please enter an email to add');
      return;
    }

    try {
      // Fetch users and find by email
      const users = await api.get('/users').then(r => r.data);
      const user = users.find(u => u.email?.toLowerCase() === memberEmail.trim().toLowerCase());
      if (!user) {
        setError('User not found by that email');
        return;
      }
      await api.post(`/maintenance-teams/${teamId}/members`, { technicianId: user.id });
      setActionMsg('Member added successfully');
      setMemberEmail('');
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add member');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" onClick={onClose}>
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-black/40" />
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full" onClick={(e) => e.stopPropagation()}>
          <div className="bg-white px-6 py-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg leading-6 font-semibold text-slate-900">Team Details</h3>
              <button onClick={onClose} className="text-slate-600 text-sm">Close</button>
            </div>

            {loading && <p className="text-sm text-slate-500">Loading…</p>}
            {error && (
              <div className="mb-3 p-3 rounded bg-red-50 border border-red-200 text-sm text-red-700">{error}</div>
            )}
            {actionMsg && (
              <div className="mb-3 p-3 rounded bg-green-50 border border-green-200 text-sm text-green-700">{actionMsg}</div>
            )}

            {details && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div className="p-4 bg-slate-50 rounded">
                    <p className="text-xs text-slate-600">Team Name</p>
                    <p className="text-sm font-semibold text-slate-900">{details.name}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded">
                    <p className="text-xs text-slate-600">Technicians</p>
                    <p className="text-sm font-semibold text-slate-900">{details.technicianCount}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded">
                    <p className="text-xs text-slate-600">Equipments</p>
                    <p className="text-sm font-semibold text-slate-900">{details.equipmentCount}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded">
                    <p className="text-xs text-slate-600">Status</p>
                    <p className={`text-sm font-semibold ${details.busy ? 'text-red-700' : 'text-green-700'}`}>{details.busy ? 'Busy' : 'Free'}</p>
                    <p className="text-xs text-slate-600">Active Requests: {details.activeRequestsCount}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Members</h4>
                    <div className="space-y-2">
                      {details.technicians?.length ? details.technicians.map(t => (
                        <div key={t.id} className="flex items-center justify-between p-2 border border-slate-200 rounded">
                          <div>
                            <p className="text-sm font-medium text-slate-900">{t.name}</p>
                            <p className="text-xs text-slate-600">{t.email}</p>
                          </div>
                          <span className="text-xs text-slate-500">{t.role}</span>
                        </div>
                      )) : (
                        <p className="text-xs text-slate-500">No members</p>
                      )}
                    </div>

                    <form onSubmit={handleAddMember} className="mt-4 flex gap-2">
                      <input
                        type="email"
                        value={memberEmail}
                        onChange={(e) => setMemberEmail(e.target.value)}
                        placeholder="Member email to add"
                        className="flex-1 px-3 py-2 border border-slate-300 rounded"
                      />
                      <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700">
                        Add Member
                      </button>
                    </form>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Equipments</h4>
                    <div className="space-y-2">
                      {details.equipments?.length ? details.equipments.map(e => (
                        <div key={e.id} className="p-2 border border-slate-200 rounded">
                          <p className="text-sm font-medium text-slate-900">{e.name}</p>
                          <p className="text-xs text-slate-600">{e.category} • {e.serialNumber}</p>
                        </div>
                      )) : (
                        <p className="text-xs text-slate-500">No equipments</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
