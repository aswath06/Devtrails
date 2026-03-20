import { useState, useEffect } from 'react';
import { FileText, IndianRupee, Clock, CheckCircle2 } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import ClaimTimeline from '../components/ui/ClaimTimeline';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { claims } from '../data/mockData';

export default function ClaimsPage() {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const filters = ['All', 'Pending', 'Approved', 'Paid'];

  const filteredClaims =
    filter === 'All' ? claims : claims.filter((c) => c.status === filter);

  const totalPaid = claims
    .filter((c) => c.status === 'Paid')
    .reduce((sum, c) => sum + c.amount, 0);

  const totalPending = claims
    .filter((c) => c.status === 'Pending')
    .reduce((sum, c) => sum + c.amount, 0);

  if (loading) {
    return (
      <div className="space-y-8">
        <LoadingSkeleton type="card" count={3} />
        <LoadingSkeleton type="timeline" count={3} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Claims</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Auto-triggered claims and payout history
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        <StatCard
          icon={FileText}
          label="Total Claims"
          value={claims.length}
          trend="up"
          trendValue="This month"
          color="primary"
          delay={0}
        />
        <StatCard
          icon={IndianRupee}
          label="Total Paid Out"
          value={`₹${totalPaid.toLocaleString()}`}
          trend="up"
          trendValue="All time"
          color="accent"
          delay={100}
        />
        <StatCard
          icon={Clock}
          label="Pending Amount"
          value={`₹${totalPending.toLocaleString()}`}
          trendValue="Processing"
          color="amber"
          delay={200}
        />
      </div>

      {/* Info banner */}
      <div className="glass-card-static animate-slide-up !bg-primary-50 dark:!bg-primary-900/10 border border-primary-200 dark:border-primary-800/50" style={{ animationDelay: '300ms' }}>
        <div className="flex items-start gap-3">
          <CheckCircle2 size={20} className="text-primary-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-primary-700 dark:text-primary-400">Auto-Triggered Claims</p>
            <p className="text-xs text-primary-600 dark:text-primary-300 mt-0.5">
              Claims are automatically triggered when AI detects disruptions in your zone. No manual filing needed — payouts are processed within 2 hours.
            </p>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 animate-slide-up" style={{ animationDelay: '400ms' }}>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              filter === f
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
            }`}
          >
            {f}
            {f !== 'All' && (
              <span className="ml-1.5 opacity-70">
                ({claims.filter((c) => c.status === f).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="animate-slide-up" style={{ animationDelay: '500ms' }}>
        {filteredClaims.length > 0 ? (
          <ClaimTimeline claims={filteredClaims} />
        ) : (
          <div className="glass-card-static text-center py-12">
            <FileText size={40} className="text-surface-300 dark:text-surface-600 mx-auto mb-3" />
            <p className="text-surface-500 dark:text-surface-400">No {filter.toLowerCase()} claims found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
