import { CloudRain, Wind, AlertTriangle, Thermometer, CheckCircle2, Clock, CreditCard } from 'lucide-react';

const iconMap = {
  'cloud-rain': CloudRain,
  'wind': Wind,
  'alert-triangle': AlertTriangle,
  'thermometer': Thermometer,
};

const statusConfig = {
  Pending: {
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    border: 'border-amber-300 dark:border-amber-700',
    icon: Clock,
    badge: 'badge-warning',
  },
  Approved: {
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-300 dark:border-blue-700',
    icon: CheckCircle2,
    badge: 'badge-info',
  },
  Paid: {
    color: 'text-accent-500',
    bg: 'bg-accent-50 dark:bg-accent-900/20',
    border: 'border-accent-300 dark:border-accent-700',
    icon: CreditCard,
    badge: 'badge-success',
  },
};

export default function ClaimTimeline({ claims }) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-surface-200 dark:bg-surface-700" />

      <div className="space-y-6">
        {claims.map((claim, index) => {
          const EventIcon = iconMap[claim.icon] || AlertTriangle;
          const status = statusConfig[claim.status];
          const StatusIcon = status.icon;

          const triggerDate = new Date(claim.triggeredAt);
          const dateStr = triggerDate.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
          });
          const timeStr = triggerDate.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <div
              key={claim.id}
              className="relative pl-14 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Timeline node */}
              <div className={`absolute left-3.5 w-5 h-5 rounded-full ${status.bg} ${status.border} border-2 flex items-center justify-center`}>
                <div className={`w-2 h-2 rounded-full ${claim.status === 'Pending' ? 'bg-amber-500 animate-pulse' : claim.status === 'Approved' ? 'bg-blue-500' : 'bg-accent-500'}`} />
              </div>

              <div className={`glass-card ${status.bg} border ${status.border}`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`p-2 rounded-lg ${status.bg} flex-shrink-0`}>
                      <EventIcon size={18} className={status.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="font-semibold text-surface-900 dark:text-white text-sm">{claim.type}</h4>
                        <span className={status.badge}>{claim.status}</span>
                        <span className="text-xs text-surface-400 font-mono">{claim.id}</span>
                      </div>
                      <p className="text-xs text-surface-600 dark:text-surface-400 leading-relaxed mb-2">
                        {claim.description}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-surface-400">
                        <span>{dateStr} at {timeStr}</span>
                        {claim.resolvedAt && (
                          <span className="flex items-center gap-1">
                            <StatusIcon size={12} />
                            Resolved
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xl font-bold text-surface-900 dark:text-white">₹{claim.amount}</div>
                    <div className="text-xs text-surface-400">Payout</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
