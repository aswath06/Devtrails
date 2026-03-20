import { Check } from 'lucide-react';

export default function PlanCard({ plan, riskLevel, dynamicPrice, onBuy, isActive, delay = 0 }) {
  return (
    <div
      className={`relative glass-card animate-slide-up overflow-hidden ${
        plan.popular
          ? 'ring-2 ring-primary-500 dark:ring-primary-400'
          : ''
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {plan.popular && (
        <div className="absolute top-0 right-0">
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl">
            MOST POPULAR
          </div>
        </div>
      )}

      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4 shadow-lg`}>
        <span className="text-white font-bold text-lg">
          {plan.name.charAt(0)}
        </span>
      </div>

      <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-1">
        {plan.name}
      </h3>
      <p className="text-sm text-surface-500 dark:text-surface-400 mb-4">
        {plan.description}
      </p>

      <div className="flex items-baseline gap-1 mb-1">
        <span className="text-4xl font-extrabold text-surface-900 dark:text-white">
          ₹{dynamicPrice || plan.price}
        </span>
        <span className="text-surface-500 dark:text-surface-400 text-sm">/{plan.period}</span>
      </div>

      {dynamicPrice && dynamicPrice !== plan.price && (
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs line-through text-surface-400">₹{plan.price}</span>
          <span className="badge-warning text-[10px]">
            {riskLevel} risk pricing
          </span>
        </div>
      )}
      {(!dynamicPrice || dynamicPrice === plan.price) && <div className="mb-4" />}

      <div className="text-sm text-surface-600 dark:text-surface-300 mb-6">
        Coverage up to <span className="font-bold text-surface-900 dark:text-white">₹{plan.coverage.toLocaleString()}</span>
      </div>

      <ul className="space-y-3 mb-6">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-surface-600 dark:text-surface-300">
            <Check size={16} className="text-accent-500 flex-shrink-0 mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => onBuy(plan)}
        disabled={isActive}
        className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 active:scale-95 ${
          isActive
            ? 'bg-accent-100 dark:bg-accent-900/20 text-accent-700 dark:text-accent-400 cursor-default'
            : plan.popular
              ? 'btn-primary w-full'
              : 'btn-secondary w-full'
        }`}
      >
        {isActive ? '✓ Active Plan' : 'Buy Plan'}
      </button>
    </div>
  );
}
