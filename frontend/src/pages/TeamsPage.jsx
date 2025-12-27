import { useEffect, useState } from 'react';
import TeamList from '../components/TeamList.jsx';
import AddTechnicianModal from '../components/AddTechnicianModal.jsx';
import TeamDetailModal from '../components/TeamDetailModal.jsx';
import { Api } from '../services/api.js';

export default function TeamsPage() {
  const [teams, setTeams] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [showTeamDetails, setShowTeamDetails] = useState(false);

  const load = async () => {
    try {
      const data = await Api.listTeams();
      setTeams(data);
    } catch (err) {
      alert(err.message || 'Failed to load teams');
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Teams</p>
          <h1 className="text-4xl font-bold text-slate-900">Maintenance Teams</h1>
          <p className="text-slate-600">Manage and view all maintenance teams, their members, and assigned equipment.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          + Add Technician
        </button>
      </div>

      {/* Teams List */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">All Teams</h2>
        <TeamList
          teams={teams}
          onSelect={(team) => {
            setSelectedTeamId(team.id);
            setShowTeamDetails(true);
          }}
        />
      </div>

      <AddTechnicianModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={() => {
          load();
          alert('Technician added successfully!');
        }}
      />

      <TeamDetailModal
        teamId={selectedTeamId}
        isOpen={showTeamDetails}
        onClose={() => setShowTeamDetails(false)}
      />
    </div>
  );
}
