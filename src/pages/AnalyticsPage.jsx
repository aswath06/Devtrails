import { useState, useEffect } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { TrendingUp, BarChart3, Activity } from 'lucide-react';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { weeklyEarnings, claimsHistory, riskTrends } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-surface-800 rounded-xl px-4 py-3 shadow-xl border border-surface-200 dark:border-surface-700">
      <p className="text-xs font-semibold text-surface-900 dark:text-white mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs text-surface-600 dark:text-surface-300">
          {p.name}: <span className="font-semibold" style={{ color: p.color }}>
            {typeof p.value === 'number' && p.name !== 'Risk Score'
              ? `₹${p.value.toLocaleString()}`
              : p.value}
          </span>
        </p>
      ))}
    </div>
  );
};

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="skeleton h-8 w-48" />
        <div className="grid lg:grid-cols-2 gap-6">
          <LoadingSkeleton type="chart" />
          <LoadingSkeleton type="chart" />
        </div>
        <LoadingSkeleton type="chart" />
      </div>
    );
  }

  const totalEarnings = weeklyEarnings.reduce((s, w) => s + w.earnings, 0);
  const totalClaims = claimsHistory.reduce((s, c) => s + c.amount, 0);
  const avgRisk = Math.round(riskTrends.reduce((s, r) => s + r.score, 0) / riskTrends.length);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Analytics</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Detailed insights into your earnings, claims, and risk trends
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        {[
          { icon: TrendingUp, label: 'Total Earnings (8 Weeks)', value: `₹${totalEarnings.toLocaleString()}`, color: 'from-primary-500 to-primary-600' },
          { icon: BarChart3, label: 'Total Claims (6 Months)', value: `₹${totalClaims.toLocaleString()}`, color: 'from-accent-500 to-accent-600' },
          { icon: Activity, label: 'Avg Risk Score (7 Days)', value: `${avgRisk}/100`, color: 'from-amber-500 to-orange-500' },
        ].map((item, i) => (
          <div key={i} className="glass-card animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}>
                <item.icon size={22} />
              </div>
              <div>
                <p className="text-xs text-surface-500 dark:text-surface-400">{item.label}</p>
                <p className="text-xl font-bold text-surface-900 dark:text-white">{item.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Earnings Area Chart */}
        <div className="glass-card-static animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-surface-900 dark:text-white">Weekly Earnings</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">Earnings & claims over 8 weeks</p>
            </div>
            <TrendingUp size={18} className="text-primary-500" />
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={weeklyEarnings}>
              <defs>
                <linearGradient id="aEarnings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="aClaims" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="earnings" stroke="#6366f1" strokeWidth={2.5} fill="url(#aEarnings)" name="Earnings" />
              <Area type="monotone" dataKey="claims" stroke="#f59e0b" strokeWidth={2} fill="url(#aClaims)" name="Claims" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Claims Bar Chart */}
        <div className="glass-card-static animate-slide-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-surface-900 dark:text-white">Claims History</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">Monthly claims amount</p>
            </div>
            <BarChart3 size={18} className="text-accent-500" />
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={claimsHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="amount" fill="#10b981" radius={[6, 6, 0, 0]} name="Amount" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk Trends */}
      <div className="glass-card-static animate-slide-up" style={{ animationDelay: '500ms' }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold text-surface-900 dark:text-white">Risk Trend (7 Days)</h3>
            <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">AI-predicted disruption risk score</p>
          </div>
          <Activity size={18} className="text-amber-500" />
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={riskTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} domain={[0, 100]} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#f59e0b"
              strokeWidth={3}
              dot={{ r: 5, fill: '#f59e0b', stroke: '#fff', strokeWidth: 2 }}
              activeDot={{ r: 7, fill: '#f59e0b', stroke: '#fff', strokeWidth: 3 }}
              name="Risk Score"
            />
            {/* Danger zone */}
            <Area
              type="monotone"
              dataKey={() => 100}
              stroke="none"
              fill="rgba(239,68,68,0.05)"
              baseValue={65}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="flex items-center gap-4 mt-3 text-xs text-surface-400">
          <span className="flex items-center gap-1.5"><span className="w-3 h-1 rounded bg-accent-500" /> Low (0-40)</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-1 rounded bg-amber-500" /> Medium (40-65)</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-1 rounded bg-red-500" /> High (65+)</span>
        </div>
      </div>
    </div>
  );
}
