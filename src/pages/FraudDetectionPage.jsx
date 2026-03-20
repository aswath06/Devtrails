import { useState, useEffect } from 'react';
import {
  ShieldAlert, Eye, Ban, Clock, CheckCircle2, XCircle,
  MapPin, AlertTriangle, Copy, Activity, Search, Filter,
} from 'lucide-react';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { fraudAlerts, fraudStats } from '../data/mockData';

const statusConfig = {
  Flagged: { icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20', badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  Blocked: { icon: Ban, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20', badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  'Under Review': { icon: Eye, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
  Cleared: { icon: CheckCircle2, color: 'text-accent-500', bg: 'bg-accent-50 dark:bg-accent-900/20', badge: 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400' },
};

const typeIcons = {
  'GPS Spoofing': MapPin,
  'Duplicate Claim': Copy,
  'Fake Weather Claim': AlertTriangle,
  'Activity Anomaly': Activity,
  'Location Anomaly': MapPin,
};

export default function FraudDetectionPage() {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedAlert, setSelectedAlert] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const filters = ['All', 'Flagged', 'Blocked', 'Under Review'];

  const filteredAlerts = fraudAlerts
    .filter((a) => filter === 'All' || a.status === filter)
    .filter((a) =>
      search === '' ||
      a.workerName.toLowerCase().includes(search.toLowerCase()) ||
      a.type.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase())
    );

  if (loading) {
    return (
      <div className="space-y-8">
        <LoadingSkeleton type="card" count={4} />
        <LoadingSkeleton type="list" count={4} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-md bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-[10px] font-bold uppercase tracking-wider">
            AI Fraud Engine
          </span>
        </div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Fraud Detection</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Anomaly detection, GPS validation, and duplicate claim prevention
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Search, label: 'Claims Scanned', value: fraudStats.totalScanned.toLocaleString(), color: 'from-primary-500 to-primary-600' },
          { icon: AlertTriangle, label: 'Flagged', value: fraudStats.flagged, color: 'from-amber-500 to-orange-500' },
          { icon: Ban, label: 'Blocked', value: fraudStats.blocked, color: 'from-red-500 to-rose-600' },
          { icon: ShieldAlert, label: 'Detection Rate', value: `${fraudStats.detectionRate}%`, color: 'from-accent-500 to-accent-600' },
        ].map((item, i) => (
          <div key={i} className="glass-card animate-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-surface-500 dark:text-surface-400 mb-1">{item.label}</p>
                <p className="text-xl font-bold text-surface-900 dark:text-white">{item.value}</p>
              </div>
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}>
                <item.icon size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Savings banner */}
      <div className="glass-card-static animate-slide-up !bg-accent-50 dark:!bg-accent-900/10 border border-accent-200 dark:border-accent-800/50" style={{ animationDelay: '300ms' }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent-100 dark:bg-accent-900/30">
              <ShieldAlert size={20} className="text-accent-600 dark:text-accent-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-accent-700 dark:text-accent-400">AI Fraud Prevention Savings</p>
              <p className="text-xs text-accent-600 dark:text-accent-300">
                Saved <span className="font-bold">₹{fraudStats.savingsThisMonth.toLocaleString()}</span> this month by blocking {fraudStats.blocked} fraudulent claims
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-surface-400">False Positive Rate</p>
            <p className="text-lg font-bold text-accent-600 dark:text-accent-400">{fraudStats.falsePositiveRate}%</p>
          </div>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3 animate-slide-up" style={{ animationDelay: '400ms' }}>
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            placeholder="Search by worker, type, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field !pl-11"
          />
        </div>
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                filter === f
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                  : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Alert cards */}
      <div className="space-y-4">
        {filteredAlerts.map((alert, i) => {
          const status = statusConfig[alert.status] || statusConfig.Flagged;
          const TypeIcon = typeIcons[alert.type] || AlertTriangle;
          const StatusIcon = status.icon;
          const isExpanded = selectedAlert === alert.id;

          return (
            <div
              key={alert.id}
              className={`glass-card cursor-pointer animate-slide-up ${status.bg} border ${
                alert.status === 'Blocked' ? 'border-red-200 dark:border-red-800/50' :
                alert.status === 'Flagged' ? 'border-amber-200 dark:border-amber-800/50' :
                'border-blue-200 dark:border-blue-800/50'
              }`}
              style={{ animationDelay: `${(i + 5) * 80}ms` }}
              onClick={() => setSelectedAlert(isExpanded ? null : alert.id)}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className={`p-2.5 rounded-xl ${status.bg}`}>
                    <TypeIcon size={20} className={status.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h4 className="font-semibold text-surface-900 dark:text-white text-sm">{alert.type}</h4>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${status.badge}`}>
                        <StatusIcon size={10} />
                        {alert.status}
                      </span>
                      <span className="text-xs font-mono text-surface-400">{alert.id}</span>
                    </div>
                    <p className="text-xs text-surface-600 dark:text-surface-400 leading-relaxed">{alert.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-surface-400">
                      <span>Worker: <span className="font-medium text-surface-600 dark:text-surface-300">{alert.workerName}</span> ({alert.workerId})</span>
                      <span>{new Date(alert.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </div>

                {/* Risk score */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="text-center">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-lg font-bold ${
                      alert.riskScore >= 85 ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                      alert.riskScore >= 70 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' :
                      'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    }`}>
                      {alert.riskScore}
                    </div>
                    <p className="text-[9px] text-surface-400 mt-1">Risk Score</p>
                  </div>
                </div>
              </div>

              {/* Evidence (expanded) */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-surface-200 dark:border-surface-700 animate-slide-up">
                  <p className="text-xs font-semibold text-surface-700 dark:text-surface-300 mb-2">AI Evidence Chain:</p>
                  <div className="space-y-2">
                    {alert.evidence.map((e, j) => (
                      <div key={j} className="flex items-start gap-2 text-xs text-surface-600 dark:text-surface-400">
                        <XCircle size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <span>{e}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button className="px-4 py-2 rounded-xl text-xs font-semibold bg-red-500 text-white hover:bg-red-600 transition-colors">
                      Block Claim
                    </button>
                    <button className="px-4 py-2 rounded-xl text-xs font-semibold bg-accent-500 text-white hover:bg-accent-600 transition-colors">
                      Clear as Safe
                    </button>
                    <button className="px-4 py-2 rounded-xl text-xs font-semibold bg-surface-200 dark:bg-surface-700 text-surface-700 dark:text-surface-300 hover:bg-surface-300 dark:hover:bg-surface-600 transition-colors">
                      Escalate
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredAlerts.length === 0 && (
          <div className="glass-card-static text-center py-12">
            <ShieldAlert size={40} className="text-surface-300 dark:text-surface-600 mx-auto mb-3" />
            <p className="text-surface-500 dark:text-surface-400">No {filter.toLowerCase()} alerts found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
