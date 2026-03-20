import { CloudRain, Wind, AlertTriangle, Thermometer, Info } from 'lucide-react';

const iconMap = {
  weather: CloudRain,
  pollution: Wind,
  traffic: AlertTriangle,
  heat: Thermometer,
  default: Info,
};

const severityStyles = {
  high: {
    bg: 'bg-red-50 dark:bg-red-900/20',
    border: 'border-red-200 dark:border-red-800/50',
    icon: 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400',
    badge: 'badge-danger',
    dot: 'bg-red-500',
  },
  medium: {
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    border: 'border-amber-200 dark:border-amber-800/50',
    icon: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400',
    badge: 'badge-warning',
    dot: 'bg-amber-500',
  },
  low: {
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-200 dark:border-blue-800/50',
    icon: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400',
    badge: 'badge-info',
    dot: 'bg-blue-500',
  },
};

export default function AlertCard({ alert, delay = 0 }) {
  const Icon = iconMap[alert.type] || iconMap.default;
  const style = severityStyles[alert.severity] || severityStyles.low;

  const time = new Date(alert.timestamp).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      className={`rounded-xl p-4 border ${style.bg} ${style.border} animate-slide-up transition-all duration-300 hover:scale-[1.01]`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${style.icon} flex-shrink-0`}>
          <Icon size={18} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-sm text-surface-900 dark:text-white">{alert.title}</h4>
            <span className={style.badge}>{alert.severity}</span>
            {alert.active && (
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${style.dot} opacity-75`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${style.dot}`}></span>
              </span>
            )}
          </div>
          <p className="text-xs text-surface-600 dark:text-surface-400 leading-relaxed">{alert.message}</p>
          <p className="text-xs text-surface-400 dark:text-surface-500 mt-1">{time}</p>
        </div>
      </div>
    </div>
  );
}
