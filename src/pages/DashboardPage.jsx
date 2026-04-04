import { useState, useEffect } from 'react';
import {
  Wallet,
  Shield,
  Activity,
  AlertTriangle,
  TrendingUp,
  CloudRain,
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../components/ui/StatCard';
import AlertCard from '../components/ui/AlertCard';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { useAuth } from '../context/AuthContext';
import { API_BASE_URL } from '../config/api';

export default function DashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/user/dashboard`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch dashboard data');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <LoadingSkeleton type="card" count={4} />
        <div className="grid lg:grid-cols-2 gap-6">
          <LoadingSkeleton type="chart" />
        </div>
      </div>
    );
  }

  if (error) return <div className="p-8 text-center text-red-500">Error: {error}</div>;

  const { activePolicy, alerts, weeklyEarnings, user: dbUser } = data;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Welcome back, {dbUser?.name}. Here is your income protection overview.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          icon={Wallet}
          label="Weekly Earnings"
          value={`₹${dbUser?.avg_weekly_earnings?.toLocaleString() || '0'}`}
          trend="up"
          trendValue="Live from backend"
          color="primary"
          delay={0}
        />
        <StatCard
          icon={Shield}
          label="Active Policy"
          value={activePolicy ? activePolicy.name : 'No Active Policy'}
          trend="up"
          trendValue={activePolicy ? `₹${activePolicy.coverage_amount.toLocaleString()} coverage` : 'Protect your income now'}
          color="accent"
          delay={100}
        />
        <StatCard
          icon={Activity}
          label="Status"
          value={activePolicy ? 'Protected' : 'Unprotected'}
          color={activePolicy ? 'accent' : 'amber'}
          delay={200}
        />
        <StatCard
          icon={AlertTriangle}
          label="Active Alerts"
          value={alerts.length}
          trend="down"
          trendValue="Monitored 24/7"
          color="amber"
          delay={300}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card-static animate-slide-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-surface-900 dark:text-white">Weekly Earnings</h3>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={weeklyEarnings}>
              <defs>
                <linearGradient id="earningsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(v) => `₹${v}`} />
              <Tooltip />
              <Area type="monotone" dataKey="earnings" stroke="#6366f1" strokeWidth={2.5} fill="url(#earningsGrad)" name="Earnings" />
              <Area type="monotone" dataKey="protected" stroke="#10b981" strokeWidth={2.5} name="Protected" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4 animate-slide-up" style={{ animationDelay: '500ms' }}>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-surface-900 dark:text-white flex items-center gap-2">
              <CloudRain size={18} className="text-primary-500" />
              Disruption Alerts
            </h3>
          </div>
          {alerts.map((alert, i) => (
            <AlertCard key={alert.id} alert={alert} delay={i * 100} />
          ))}
          {alerts.length === 0 && (
            <div className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 text-center text-sm text-surface-500">
              No active alerts in your area.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
