import { useState, useEffect } from 'react';
import { FileText, Clock, CheckCircle2, XCircle, AlertTriangle, Search, Filter, Plus, ExternalLink, IndianRupee } from 'lucide-react';
import { API_BASE_URL } from '../config/api';
import StatCard from '../components/ui/StatCard';
import ClaimTimeline from '../components/ui/ClaimTimeline';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';

export default function ClaimsPage() {
  const [loading, setLoading] = useState(true);
  const [claimsData, setClaimsData] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/user/dashboard`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        setClaimsData(data.claims || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchClaims();
  }, []);

  const filters = ['All', 'Pending', 'Approved', 'Paid'];

  const filteredClaims =
    filter === 'All' ? claimsData : claimsData.filter((c) => c.status === filter);

  const totalPaid = claimsData
    .filter((c) => c.status === 'Paid' || c.status === 'Approved')
    .reduce((sum, c) => sum + c.amount, 0);

  const totalPending = claimsData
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
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Claims</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Auto-triggered claims and payout history from live backend data
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        <StatCard
          icon={FileText}
          label="Total Claims"
          value={claimsData.length}
          trend="up"
          trendValue="Live"
          color="primary"
          delay={0}
        />
        <StatCard
          icon={IndianRupee}
          label="Total Paid Out"
          value={`₹${totalPaid.toLocaleString()}`}
          trendValue="Verified"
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

      <div className="glass-card-static animate-slide-up !bg-primary-50 dark:!bg-primary-900/10 border border-primary-200 dark:border-primary-800/50">
        <div className="flex items-start gap-3">
          <CheckCircle2 size={20} className="text-primary-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-primary-700 dark:text-primary-400">Auto-Triggered Claims</p>
            <p className="text-xs text-primary-600 dark:text-primary-300 mt-0.5">
              Claims are automatically triggered when AI detects disruptions in your zone. Your live claims and payouts are listed below.
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${filter === f
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
              }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="animate-slide-up">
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
