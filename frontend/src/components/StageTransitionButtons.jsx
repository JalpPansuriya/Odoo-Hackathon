import { useState } from 'react';
import api from '../services/api';

const STAGE_TRANSITIONS = {
  NEW: [
    { stage: 'IN_PROGRESS', label: 'Start Progress', color: 'blue' },
    { stage: 'SCRAP', label: 'Mark as Scrap', color: 'red' }
  ],
  IN_PROGRESS: [
    { stage: 'REPAIRED', label: 'Mark Repaired', color: 'green' },
    { stage: 'SCRAP', label: 'Mark as Scrap', color: 'red' }
  ],
  REPAIRED: [],
  SCRAP: []
};

const STAGE_COLORS = {
  NEW: 'bg-gray-100 text-gray-800',
  IN_PROGRESS: 'bg-blue-100 text-blue-800',
  REPAIRED: 'bg-green-100 text-green-800',
  SCRAP: 'bg-red-100 text-red-800'
};

export default function StageTransitionButtons({ requestId, currentStage, onUpdate }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showDurationInput, setShowDurationInput] = useState(false);
  const [durationHours, setDurationHours] = useState('');

  const handleTransition = async (newStage) => {
    if (newStage === 'REPAIRED') {
      setShowDurationInput(true);
      return;
    }

    await executeTransition(newStage, null);
  };

  const executeTransition = async (newStage, duration) => {
    setLoading(true);
    setError('');

    try {
      const payload = {
        stage: newStage,
        ...(duration && { durationHours: parseFloat(duration) })
      };
      
      await api.patch(`/maintenance-requests/${requestId}/stage`, payload);
      setShowDurationInput(false);
      setDurationHours('');
      onUpdate?.();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update stage');
    } finally {
      setLoading(false);
    }
  };

  const handleDurationSubmit = () => {
    if (!durationHours || parseFloat(durationHours) <= 0) {
      setError('Please enter valid duration hours');
      return;
    }
    executeTransition('REPAIRED', durationHours);
  };

  const transitions = STAGE_TRANSITIONS[currentStage] || [];

  if (transitions.length === 0) {
    return (
      <div className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${STAGE_COLORS[currentStage]}`}>
        {currentStage.replace('_', ' ')}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {error && (
        <div className="text-xs text-red-600 mb-2">{error}</div>
      )}

      {showDurationInput ? (
        <div className="flex items-center gap-2">
          <input
            type="number"
            step="0.5"
            min="0"
            value={durationHours}
            onChange={(e) => setDurationHours(e.target.value)}
            placeholder="Duration (hours)"
            className="w-32 px-2 py-1 text-sm border border-gray-300 rounded"
          />
          <button
            onClick={handleDurationSubmit}
            disabled={loading}
            className="px-3 py-1 text-xs font-medium text-white bg-green-600 rounded hover:bg-green-700 disabled:opacity-50"
          >
            Confirm
          </button>
          <button
            onClick={() => {
              setShowDurationInput(false);
              setDurationHours('');
              setError('');
            }}
            className="px-3 py-1 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          {transitions.map(({ stage, label, color }) => (
            <button
              key={stage}
              onClick={() => handleTransition(stage)}
              disabled={loading}
              className={`px-3 py-1 text-xs font-medium text-white rounded hover:opacity-90 disabled:opacity-50 ${
                color === 'blue' ? 'bg-blue-600' :
                color === 'green' ? 'bg-green-600' :
                color === 'red' ? 'bg-red-600' : 'bg-gray-600'
              }`}
            >
              {loading ? 'Updating...' : label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
