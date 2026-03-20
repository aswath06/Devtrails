import { useState, useEffect } from 'react';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from 'recharts';
import {
  ShieldCheck, Users, IndianRupee, TrendingDown, Clock, AlertTriangle,
  MapPin, Activity,
} from 'lucide-react';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import {
  adminStats, weeklyLossRatios, predictiveRisk, claimsByZone,
} from '../data/mockData';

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

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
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

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, label: 'Active Policies', value: adminStats.activePolicies.toLocaleString(), sub: `of ${adminStats.totalPolicies.toLocaleString()} total`, color: 'from-primary-500 to-primary-600' },
          { icon: IndianRupee, label: 'Premiums Collected', value: `₹${(adminStats.totalPremiumCollected / 100000).toFixed(1)}L`, sub: 'This quarter', color: 'from-accent-500 to-accent-600' },
          { icon: TrendingDown, label: 'Loss Ratio', value: `${adminStats.lossRatio}%`, sub: adminStats.lossRatio < 80 ? 'Healthy range' : 'Above target', color: adminStats.lossRatio < 80 ? 'from-accent-500 to-accent-600' : 'from-amber-500 to-orange-500' },
          { icon: ShieldCheck, label: 'Fraud Savings', value: `₹${(adminStats.fraudSavings / 1000).toFixed(0)}K`, sub: `${adminStats.fraudDetected} cases blocked`, color: 'from-purple-500 to-violet-600' },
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

      {/* Loss Ratio Chart + Claim Distribution */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card-static animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-surface-900 dark:text-white">Weekly Loss Ratio</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">Premiums collected vs claims paid</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-primary-500" /> Premiums</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-500" /> Claims</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-amber-500" /> Ratio</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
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
        </div>

        {/* Pie chart */}
        <div className="glass-card-static animate-slide-up" style={{ animationDelay: '400ms' }}>
          <h3 className="font-semibold text-surface-900 dark:text-white mb-2">Claim Distribution</h3>
          <p className="text-xs text-surface-500 dark:text-surface-400 mb-4">By disruption type</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={claimDistribution} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {claimDistribution.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {claimDistribution.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-surface-600 dark:text-surface-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  {item.name}
                </span>
                <span className="font-semibold text-surface-900 dark:text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Predictive Analytics + Zone Risk */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Predicted vs Actual */}
        <div className="glass-card-static animate-slide-up" style={{ animationDelay: '500ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-surface-900 dark:text-white">Predictive Analytics</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">AI predicted vs actual disruption risk (next week)</p>
            </div>
            <Activity size={18} className="text-primary-500" />
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={predictiveRisk}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="predicted" stroke="#6366f1" strokeWidth={2.5} strokeDasharray="8 4" dot={{ r: 4 }} name="AI Predicted" />
              <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} name="Actual" />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-[10px] text-surface-400 mt-2 text-center">
            AI prediction accuracy: <span className="font-semibold text-accent-500">94.2%</span> correlation with actual events
          </p>
        </div>

        {/* Zone Risk Table */}
        <div className="glass-card-static animate-slide-up" style={{ animationDelay: '600ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-surface-900 dark:text-white">Claims by Zone</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">Top zones by claim frequency</p>
            </div>
            <MapPin size={18} className="text-amber-500" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-200 dark:border-surface-700">
                  <th className="text-left py-2.5 text-xs font-semibold text-surface-500 dark:text-surface-400">Zone</th>
                  <th className="text-right py-2.5 text-xs font-semibold text-surface-500 dark:text-surface-400">Claims</th>
                  <th className="text-right py-2.5 text-xs font-semibold text-surface-500 dark:text-surface-400">Amount</th>
                  <th className="text-right py-2.5 text-xs font-semibold text-surface-500 dark:text-surface-400">Risk</th>
                </tr>
              </thead>
              <tbody>
                {claimsByZone.map((zone, i) => (
                  <tr key={i} className="border-b border-surface-100 dark:border-surface-800 hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
                    <td className="py-2.5 font-medium text-surface-900 dark:text-white">{zone.zone}</td>
                    <td className="py-2.5 text-right text-surface-600 dark:text-surface-300">{zone.claims}</td>
                    <td className="py-2.5 text-right text-surface-600 dark:text-surface-300">₹{zone.amount.toLocaleString()}</td>
                    <td className="py-2.5 text-right">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        zone.risk === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                        zone.risk === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' :
                        'bg-accent-100 text-accent-700 dark:bg-accent-900/20 dark:text-accent-400'
                      }`}>
                        {zone.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="glass-card-static animate-slide-up" style={{ animationDelay: '700ms' }}>
        <h3 className="font-semibold text-surface-900 dark:text-white mb-4">Operational Metrics</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Avg Claim Time', value: adminStats.avgClaimTime, icon: Clock },
            { label: 'Claims Paid', value: `₹${(adminStats.totalClaimsPaid / 100000).toFixed(1)}L`, icon: IndianRupee },
            { label: 'Fraud Detected', value: adminStats.fraudDetected, icon: AlertTriangle },
            { label: 'Active Workers', value: adminStats.activePolicies.toLocaleString(), icon: Users },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 text-center">
              <item.icon size={20} className="text-primary-500 mx-auto mb-2" />
              <p className="text-lg font-bold text-surface-900 dark:text-white">{item.value}</p>
              <p className="text-xs text-surface-500 dark:text-surface-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
