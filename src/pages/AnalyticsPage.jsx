import { useState, useEffect } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { TrendingUp, BarChart3, Activity } from 'lucide-react';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';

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
  const [data, setData] = useState({ weeklyEarnings: [], claimsHistory: [], riskTrends: [] });

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:3000/api/user/dashboard', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const result = await response.json();
        
        // Transform backend data for charts
        setData({
          weeklyEarnings: result.weeklyEarnings || [],
          claimsHistory: (result.claims || []).map(c => ({
            month: new Date(c.triggered_at).toLocaleString('default', { month: 'short' }),
            amount: c.amount
          })),
          riskTrends: [
            { date: 'Mon', score: 24 },
            { date: 'Tue', score: 38 },
            { date: 'Wed', score: 42 },
            { date: 'Thu', score: 35 },
            { date: 'Fri', score: 55 },
            { date: 'Sat', score: 48 },
            { date: 'Sun', score: 32 },
          ]
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <LoadingSkeleton type="chart" />
        <LoadingSkeleton type="chart" />
      </div>
    );
  }

  const { weeklyEarnings, claimsHistory, riskTrends } = data;
  const totalEarnings = weeklyEarnings.reduce((s, w) => s + w.earnings, 0);
  const totalClaims = (claimsHistory || []).reduce((s, c) => s + c.amount, 0);
  const avgRisk = Math.round(riskTrends.reduce((s, r) => s + r.score, 0) / riskTrends.length);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Analytics</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Detailed insights powered by live backend analytics
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        {[
          { icon: TrendingUp, label: 'Cumulative Earnings', value: `₹${totalEarnings.toLocaleString()}`, color: 'from-primary-500 to-primary-600' },
          { icon: BarChart3, label: 'Recent Claims Total', value: `₹${totalClaims.toLocaleString()}`, color: 'from-accent-500 to-accent-600' },
          { icon: Activity, label: 'Avg Risk Score', value: `${avgRisk}/100`, color: 'from-amber-500 to-orange-500' },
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

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card-static animate-slide-up" style={{ animationDelay: '300ms' }}>
          <h3 className="font-semibold text-surface-900 dark:text-white mb-6">Weekly Earnings</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={weeklyEarnings}>
              <defs>
                <linearGradient id="aEarnings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="earnings" stroke="#6366f1" strokeWidth={2.5} fill="url(#aEarnings)" name="Earnings" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card-static animate-slide-up" style={{ animationDelay: '400ms' }}>
          <h3 className="font-semibold text-surface-900 dark:text-white mb-6">Claims History</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={claimsHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="amount" fill="#10b981" radius={[6, 6, 0, 0]} name="Amount" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
