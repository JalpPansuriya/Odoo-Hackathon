import { useState } from 'react';

export default function EquipmentDetailModal({ equipment, onClose, onSave }) {
  const [activeTab, setActiveTab] = useState('equipment');
  const [formData, setFormData] = useState(equipment || {});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave?.(formData);
      onClose?.();
    } catch (err) {
      alert(err.message || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  if (!equipment) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">{equipment.name}</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-2xl font-light"
          >
            ×
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6">
          <button
            onClick={() => setActiveTab('equipment')}
            className={`px-6 py-3 font-medium border-b-2 transition ${
              activeTab === 'equipment'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Equipment
          </button>
          <button
            onClick={() => setActiveTab('plan')}
            className={`px-6 py-3 font-medium border-b-2 transition ${
              activeTab === 'plan'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Plan
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {activeTab === 'equipment' && (
            <div className="grid grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Name?</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    placeholder="Samsung Monitor 32"
                  />
                </div>

                {/* Equipment Category */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Equipment Category?</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    placeholder="Electronics"
                  />
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Company?</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    placeholder="No Company One Assigned"
                  />
                </div>

                {/* Used By */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Used By?</label>
                  <select
                    name="usedBy"
                    value={formData.usedBy || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                  >
                    <option value="">Select...</option>
                    <option value="Employee">Employee</option>
                    <option value="Department">Department</option>
                    <option value="Shared">Shared</option>
                  </select>
                </div>

                {/* Maintenance Team */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Maintenance Team?</label>
                  <input
                    type="text"
                    name="maintenanceTeam"
                    value={formData.maintenanceTeamName || ''}
                    readOnly
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-sm text-slate-600"
                    placeholder="Internal Maintenance"
                  />
                </div>

                {/* Assigned Date */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Assigned Date?</label>
                  <input
                    type="date"
                    name="assignedDate"
                    value={formData.purchaseDate || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description || ''}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    placeholder="Enter equipment description..."
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Technician */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Technician?</label>
                  <input
                    type="text"
                    name="technician"
                    value={formData.defaultTechnicianName || ''}
                    readOnly
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-sm text-slate-600"
                    placeholder="Alfred Adams"
                  />
                </div>

                {/* Employee */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Employee?</label>
                  <input
                    type="text"
                    name="employee"
                    value={formData.ownerName || ''}
                    readOnly
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-sm text-slate-600"
                    placeholder="Abigail Patterson"
                  />
                </div>

                {/* Scrap Date */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Scrap Date?</label>
                  <input
                    type="date"
                    name="scrapDate"
                    value={formData.scrapDate || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                  />
                </div>

                {/* Used in location */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Used in location?</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    placeholder="Building A - Floor 2"
                  />
                </div>

                {/* Work Station */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Work Station?</label>
                  <input
                    type="text"
                    name="workStation"
                    value={formData.workStation || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    placeholder="Enter work station..."
                  />
                </div>

                {/* Warranty End Date */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Warranty End Date?</label>
                  <input
                    type="date"
                    name="warrantyEndDate"
                    value={formData.warrantyEndDate || ''}
                    readOnly
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-sm text-slate-600"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'plan' && (
            <div className="text-center py-12 text-slate-500">
              <p className="text-lg">Plan tab - Coming soon</p>
              <p className="text-sm mt-2">Additional planning features will be available here</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-6 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium text-sm transition"
            >
              Cancel
            </button>
            {activeTab === 'equipment' && (
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 font-medium text-sm transition"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
