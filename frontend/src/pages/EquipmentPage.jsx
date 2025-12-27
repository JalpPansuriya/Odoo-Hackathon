import { useEffect, useState } from 'react';
import EquipmentGrid from '../components/EquipmentGrid.jsx';
import EquipmentDetailModal from '../components/EquipmentDetailModal.jsx';
import AddEquipmentModal from '../components/AddEquipmentModal.jsx';
import RequestList from '../components/RequestList.jsx';
import { Api } from '../services/api.js';

export default function EquipmentPage() {
  const [equipment, setEquipment] = useState([]);
  const [requests, setRequests] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const loadEquipment = async () => {
    try {
      const data = await Api.listEquipment();
      setEquipment(data);
    } catch (err) {
      alert(err.message || 'Failed to load equipment');
    }
  };

  const handleViewEquipment = (equipmentItem) => {
    setSelectedEquipment(equipmentItem);
  };

  const handleSaveEquipment = async (updatedData) => {
    try {
      // In a real app, you'd call an update endpoint
      // await Api.updateEquipment(updatedData.id, updatedData);
      alert('Equipment updated (API endpoint needed)');
      await loadEquipment();
    } catch (err) {
      alert(err.message || 'Failed to save equipment');
    }
  };

  const loadRequestsFor = async (id) => {
    setSelectedId(id);
    try {
      const data = await Api.getEquipmentRequests(id);
      setRequests(data);
    } catch (err) {
      alert(err.message || 'Failed to load maintenance for equipment');
    }
  };

  useEffect(() => { loadEquipment(); }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Equipment</p>
          <h1 className="text-4xl font-bold text-slate-900">Equipment Master</h1>
          <p className="text-slate-600">Browse and manage all equipment, view maintenance history, and track asset status.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          + Add Equipment
        </button>
      </div>

      {/* Equipment Grid */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">All Equipment</h2>
        <EquipmentGrid equipment={equipment} onSmartClick={loadRequestsFor} onViewClick={handleViewEquipment} />
      </div>

      {/* Maintenance Requests */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-slate-900">Maintenance History</h2>
          <p className="text-sm text-slate-500">{selectedId ? `Equipment #${selectedId}` : 'Select equipment above'}</p>
        </div>
        <RequestList requests={requests} onUpdate={loadEquipment} />
      </div>

      <EquipmentDetailModal
        equipment={selectedEquipment}
        onClose={() => setSelectedEquipment(null)}
        onSave={handleSaveEquipment}
      />

      <AddEquipmentModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={() => {
          loadEquipment();
          alert('Equipment added successfully!');
        }}
      />
    </div>
  );
}
