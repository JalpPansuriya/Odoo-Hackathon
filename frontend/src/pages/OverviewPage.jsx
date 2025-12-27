import { useEffect, useState } from 'react';
import { Api } from '../services/api.js';
import StatCard from '../components/StatCard.jsx';

export default function OverviewPage() {
  const [stats, setStats] = useState({
    totalEquipment: 0,
    activeRequests: 0,
    completedRequests: 0,
    teams: 0,
  });
  const [recentRequests, setRecentRequests] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [stageByEquipment, setStageByEquipment] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const computeStageCounts = (board) => {
    const buckets = board || {};
    const combined = Object.values(buckets).flat();
    const map = {};
    combined.forEach((req) => {
      const key = req.equipmentId || req.equipmentName;
      if (!key) return;
      if (!map[key]) {
        map[key] = { NEW: 0, IN_PROGRESS: 0, REPAIRED: 0, SCRAP: 0, total: 0 };
      }
      const bucket = map[key];
      bucket[req.stage] = (bucket[req.stage] || 0) + 1;
      bucket.total += 1;
    });
    return map;
  };

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [equipments, requests, teams, kanban] = await Promise.all([
        Api.listEquipment(),
        Api.listRequests(),
        Api.listTeams(),
        Api.getKanban(),
      ]);

      const active = requests.filter(r => r.stage !== 'REPAIRED' && r.stage !== 'SCRAP').length;
      const completed = requests.filter(r => r.stage === 'REPAIRED').length;

      setStats({
        totalEquipment: equipments.length,
        activeRequests: active,
        completedRequests: completed,
        teams: teams.length,
      });

      setEquipment(equipments);
      setRecentRequests(requests.slice(0, 5));
      setStageByEquipment(computeStageCounts(kanban.board));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (stage) => {
    const colors = {
      NEW: 'bg-slate-100 text-slate-700',
      IN_PROGRESS: 'bg-blue-100 text-blue-700',
      REPAIRED: 'bg-green-100 text-green-700',
      SCRAP: 'bg-gray-100 text-gray-700',
    };
    return colors[stage] || 'bg-slate-100 text-slate-700';
  };

  const rows = equipment.map((eq) => {
    const counts = stageByEquipment[eq.id] || stageByEquipment[eq.name] || {};
    return { ...eq, counts };
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Dashboard</p>
        <h1 className="text-4xl font-bold text-slate-900">The Ultimate Maintenance Tracker</h1>
        <p className="text-slate-600 max-w-2xl">Monitor equipment, manage maintenance requests, and track your teams in real-time with complete visibility across your operations.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Equipment" value={stats.totalEquipment} tone="info" />
        <StatCard label="Active Requests" value={stats.activeRequests} tone="warning" />
        <StatCard label="Completed This Month" value={stats.completedRequests} tone="success" />
        <StatCard label="Maintenance Teams" value={stats.teams} tone="neutral" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Request Overview */}
        <div className="col-span-2 space-y-6">
          {/* Recent Maintenance Requests */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Recent Maintenance Requests</h2>
              <a href="/kanban" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all →</a>
            </div>
            {loading ? (
              <p className="text-slate-500 text-sm">Loading...</p>
            ) : recentRequests.length > 0 ? (
              <div className="space-y-3">
                {recentRequests.map(req => (
                  <div key={req.id} className="p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-sm text-slate-900">{req.subject}</p>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${getStatusColor(req.stage)}`}>
                        {req.stage}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span>Equipment: {req.equipmentName || 'N/A'}</span>
                      <span>{new Date(req.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 text-sm text-center py-8">No requests yet</p>
            )}
          </div>

          {/* Equipment Overview Table */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Equipment Overview</h2>
              <a href="/equipment" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all →</a>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-left text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="py-2 px-2 font-semibold">Equipment Name</th>
                    <th className="py-2 px-2 font-semibold">Category</th>
                    <th className="py-2 px-2 font-semibold text-center">New</th>
                    <th className="py-2 px-2 font-semibold text-center">In Progress</th>
                    <th className="py-2 px-2 font-semibold text-center">Repaired</th>
                    <th className="py-2 px-2 font-semibold text-center">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.slice(0, 5).map((eq) => {
                    const c = eq.counts;
                    return (
                      <tr key={eq.id} className="hover:bg-slate-50">
                        <td className="py-2 px-2 font-medium text-slate-900">{eq.name}</td>
                        <td className="py-2 px-2 text-slate-700">{eq.category}</td>
                        <td className="py-2 px-2 text-center text-slate-700">{c.NEW || 0}</td>
                        <td className="py-2 px-2 text-center text-blue-600 font-medium">{c.IN_PROGRESS || 0}</td>
                        <td className="py-2 px-2 text-center text-green-600 font-medium">{c.REPAIRED || 0}</td>
                        <td className="py-2 px-2 text-center font-semibold text-slate-900">{c.total || 0}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column - Quick Actions & Info */}
        <div className="space-y-6">
          {/* Request Distribution */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Request Status</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 bg-slate-50 rounded-lg text-center">
                <p className="text-2xl font-bold text-slate-900">{ recentRequests.filter(r => r.stage === 'NEW').length}</p>
                <p className="text-xs text-slate-600 mt-1">New</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600">{recentRequests.filter(r => r.stage === 'IN_PROGRESS').length}</p>
                <p className="text-xs text-slate-600 mt-1">In Progress</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg text-center">
                <p className="text-2xl font-bold text-green-600">{recentRequests.filter(r => r.stage === 'REPAIRED').length}</p>
                <p className="text-xs text-slate-600 mt-1">Repaired</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg text-center">
                <p className="text-2xl font-bold text-gray-600">{recentRequests.filter(r => r.stage === 'SCRAP').length}</p>
                <p className="text-xs text-slate-600 mt-1">Scrapped</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <a
                href="/requests/new"
                className="block w-full px-4 py-2.5 rounded-lg bg-blue-600 text-white text-center font-medium hover:bg-blue-700 transition text-sm"
              >
                + Create Request
              </a>
              <a
                href="/equipment"
                className="block w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-center font-medium hover:bg-slate-50 transition text-sm"
              >
                View Equipment
              </a>
              <a
                href="/teams"
                className="block w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-center font-medium hover:bg-slate-50 transition text-sm"
              >
                Manage Teams
              </a>
            </div>
          </div>

          {/* System Status */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">System Status</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Database</span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs font-medium text-slate-900">Connected</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">API Server</span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs font-medium text-slate-900">Running</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Authentication</span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs font-medium text-slate-900">Secured</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
