import { useState, useEffect } from 'react';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from 'recharts';
import {
  ShieldCheck, Users, IndianRupee, TrendingDown, Clock, AlertTriangle,
  MapPin, Activity, Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { API_BASE_URL } from '../config/api';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-surface-800 rounded-xl px-4 py-3 shadow-xl border border-surface-200 dark:border-surface-700">
      <p className="text-xs font-semibold text-surface-900 dark:text-white mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs text-surface-600 dark:text-surface-300">
          {p.name}: <span className="font-semibold" style={{ color: p.color }}>
            {p.name === 'Loss Ratio' ? `${p.value}%` : `₹${p.value.toLocaleString()}`}
          </span>
        </p>
      ))}
    </div>
  );
};

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/admin/stats`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch admin stats');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <LoadingSkeleton type="card" count={4} />
        <div className="grid lg:grid-cols-2 gap-6">
          <LoadingSkeleton type="chart" />
          <LoadingSkeleton type="chart" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <div className="max-w-md mx-auto p-6 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-3xl">
          <AlertTriangle size={40} className="mx-auto text-red-500 mb-4" />
          <h2 className="text-xl font-bold text-red-700 dark:text-red-400 mb-2">Connection Error</h2>
          <p className="text-sm text-red-600 dark:text-red-300 mb-4">
            Could not connect to the backend server. Please ensure the database is initialized and the server is running.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  const { stats = {}, weeklyLossRatios = [], claimsByZone = [] } = data || {};

  const claimDistribution = [
    { name: 'Heavy Rain', value: 38 },
    { name: 'Air Pollution', value: 22 },
    { name: 'Extreme Heat', value: 18 },
    { name: 'Curfew/Bandh', value: 12 },
    { name: 'Flooding', value: 10 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-[10px] font-bold uppercase tracking-wider">
              Admin
            </span>
          </div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Insurer Dashboard</h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            Portfolio analytics, loss ratios & predictive risk insights
          </p>
        </div>
        <Link to="/admin-management" className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Manage Users & Plans
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, label: 'Active Policies', value: (stats.active_policies || 0).toLocaleString(), sub: `of ${(stats.total_policies || 0).toLocaleString()} total`, color: 'from-primary-500 to-primary-600' },
          { icon: IndianRupee, label: 'Premiums Collected', value: `₹${((stats.total_premium_collected || 0) / 100000).toFixed(1)}L`, sub: 'This quarter', color: 'from-accent-500 to-accent-600' },
          { icon: TrendingDown, label: 'Loss Ratio', value: `${stats.loss_ratio || 0}%`, sub: (stats.loss_ratio || 0) < 80 ? 'Healthy range' : 'Above target', color: (stats.loss_ratio || 0) < 80 ? 'from-accent-500 to-accent-600' : 'from-amber-500 to-orange-500' },
          { icon: ShieldCheck, label: 'Fraud Savings', value: `₹${((stats.fraud_savings || 0) / 1000).toFixed(0)}K`, sub: `${stats.fraud_detected || 0} cases blocked`, color: 'from-purple-500 to-violet-600' },
        ].map((item, i) => (
          <div key={i} className="glass-card animate-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-surface-500 dark:text-surface-400 mb-1">{item.label}</p>
                <p className="text-xl font-bold text-surface-900 dark:text-white">{item.value}</p>
                <p className="text-[10px] text-surface-400 mt-1">{item.sub}</p>
              </div>
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}>
                <item.icon size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card-static animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-surface-900 dark:text-white">Weekly Loss Ratio</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">Premiums collected vs claims paid</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            {weeklyLossRatios.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyLossRatios}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                  <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `₹${v / 1000}k`} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} domain={[50, 100]} tickFormatter={(v) => `${v}%`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar yAxisId="left" dataKey="premiums" fill="#6366f1" radius={[4, 4, 0, 0]} name="Premiums" />
                  <Bar yAxisId="left" dataKey="claims" fill="#ef4444" radius={[4, 4, 0, 0]} name="Claims" />
                  <Line yAxisId="right" type="monotone" dataKey="ratio" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4, fill: '#f59e0b' }} name="Loss Ratio" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center bg-surface-50 dark:bg-surface-800/50 rounded-2xl border border-dashed border-surface-200 dark:border-surface-700">
                <p className="text-surface-400 text-sm">No chart data available.</p>
              </div>
            )}
          </div>
        </div>

        <div className="glass-card-static animate-slide-up" style={{ animationDelay: '400ms' }}>
          <h3 className="font-semibold text-surface-900 dark:text-white mb-2">Claim Distribution</h3>
          <p className="text-xs text-surface-500 dark:text-surface-400 mb-4">By disruption type</p>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={claimDistribution} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {claimDistribution.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Claims by Zone */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card-static animate-slide-up" style={{ animationDelay: '500ms' }}>
          <h3 className="font-semibold text-surface-900 dark:text-white mb-6">Claims by Zone</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-200 dark:border-surface-700">
                  <th className="text-left py-2.5 text-xs font-semibold text-surface-500">Zone</th>
                  <th className="text-right py-2.5 text-xs font-semibold text-surface-500">Claims</th>
                  <th className="text-right py-2.5 text-xs font-semibold text-surface-500">Risk</th>
                </tr>
              </thead>
              <tbody>
                {claimsByZone.length > 0 ? claimsByZone.map((zone, i) => (
                  <tr key={i} className="border-b border-surface-100 dark:border-surface-800">
                    <td className="py-2.5 font-medium">{zone.zone}</td>
                    <td className="py-2.5 text-right">{zone.claims}</td>
                    <td className="py-2.5 text-right">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] ${zone.risk === 'High' ? 'bg-red-100 text-red-700' : 'bg-accent-100 text-accent-700'}`}>
                        {zone.risk}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="3" className="py-8 text-center text-surface-500 italic">No zone data available.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
