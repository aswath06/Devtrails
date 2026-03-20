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
import {
  activePolicy,
  alerts,
  weeklyEarnings,
  getRiskScore,
} from '../data/mockData';

export default function DashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [risk, setRisk] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRisk(getRiskScore());
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <LoadingSkeleton type="card" count={4} />
        <div className="grid lg:grid-cols-2 gap-6">
          <LoadingSkeleton type="chart" />
          <LoadingSkeleton type="list" count={3} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Your income protection overview for this week
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          icon={Wallet}
          label="Weekly Earnings"
          value={`₹${user?.avgWeeklyEarnings?.toLocaleString() || '4,200'}`}
          trend="up"
          trendValue="+8% vs last week"
          color="primary"
          delay={0}
        />
        <StatCard
          icon={Shield}
          label="Active Policy"
          value={activePolicy.plan}
          trend="up"
          trendValue={`₹${activePolicy.coverageAmount.toLocaleString()} coverage`}
          color="accent"
          delay={100}
        />
        <StatCard
          icon={Activity}
          label="Risk Level"
          value={`${risk?.level} (${risk?.score})`}
          trend={risk?.level === 'Low' ? 'up' : risk?.level === 'High' ? 'down' : null}
          trendValue={risk?.level === 'Low' ? 'Favorable conditions' : risk?.level === 'High' ? 'Exercise caution' : 'Moderate risk'}
          color={risk?.level === 'Low' ? 'accent' : risk?.level === 'High' ? 'red' : 'amber'}
          delay={200}
        />
        <StatCard
          icon={AlertTriangle}
          label="Active Alerts"
          value={alerts.filter((a) => a.active).length}
          trend="down"
          trendValue="Monitored 24/7"
          color="amber"
          delay={300}
        />
      </div>

      {/* Charts + Alerts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Earnings chart */}
        <div className="lg:col-span-2 glass-card-static animate-slide-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-surface-900 dark:text-white">Weekly Earnings</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">Protected vs total earnings</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-primary-500" /> Earnings
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-accent-500" /> Protected
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={weeklyEarnings}>
              <defs>
                <linearGradient id="earningsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="protectedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="week"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#94a3b8' }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#94a3b8' }}
                tickFormatter={(v) => `₹${v / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                  padding: '12px 16px',
                }}
                formatter={(value) => [`₹${value.toLocaleString()}`, '']}
              />
              <Area
                type="monotone"
                dataKey="earnings"
                stroke="#6366f1"
                strokeWidth={2.5}
                fill="url(#earningsGrad)"
                name="Earnings"
              />
              <Area
                type="monotone"
                dataKey="protected"
                stroke="#10b981"
                strokeWidth={2.5}
                fill="url(#protectedGrad)"
                name="Protected"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts */}
        <div className="space-y-4 animate-slide-up" style={{ animationDelay: '500ms' }}>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-surface-900 dark:text-white flex items-center gap-2">
              <CloudRain size={18} className="text-primary-500" />
              Disruption Alerts
            </h3>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
            </span>
          </div>
          {alerts.map((alert, i) => (
            <AlertCard key={alert.id} alert={alert} delay={i * 100} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card-static animate-slide-up" style={{ animationDelay: '600ms' }}>
        <h3 className="font-semibold text-surface-900 dark:text-white mb-4">Quick Stats</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Deliveries', value: user?.totalDeliveries?.toLocaleString() || '1,247', icon: TrendingUp },
            { label: 'Platform', value: user?.platform || 'Zomato', icon: Shield },
            { label: 'Rider Rating', value: `${user?.rating || 4.8}★`, icon: Activity },
            { label: 'Vehicle', value: user?.vehicleType || 'Two Wheeler', icon: Wallet },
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
