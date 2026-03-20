import { useState, useEffect } from 'react';
import { Shield, Activity, Star } from 'lucide-react';
import PlanCard from '../components/ui/PlanCard';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { insurancePlans, activePolicy, getRiskScore, getDynamicPricing } from '../data/mockData';

export default function PlansPage() {
  const [loading, setLoading] = useState(true);
  const [risk, setRisk] = useState(null);
  const [purchased, setPurchased] = useState(activePolicy.plan);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRisk(getRiskScore());
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const handleBuy = (plan) => {
    setPurchased(plan.name);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="skeleton h-8 w-64" />
        <LoadingSkeleton type="card" count={3} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Insurance Plans</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Choose the right coverage for your needs
        </p>
      </div>

      {/* Risk indicator */}
      <div className="glass-card-static animate-slide-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${
              risk?.level === 'Low' ? 'bg-accent-100 dark:bg-accent-900/30' :
              risk?.level === 'High' ? 'bg-red-100 dark:bg-red-900/30' :
              'bg-amber-100 dark:bg-amber-900/30'
            }`}>
              <Activity size={22} className={risk?.color} />
            </div>
            <div>
              <p className="text-sm text-surface-500 dark:text-surface-400">Current AI Risk Assessment</p>
              <p className="text-lg font-bold text-surface-900 dark:text-white">
                {risk?.level} Risk <span className="text-sm font-normal text-surface-400">(Score: {risk?.score}/100)</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-primary-500" />
            <span className="text-sm text-surface-600 dark:text-surface-300">
              {risk?.level === 'Low' ? 'Standard pricing applies' :
               risk?.level === 'High' ? 'Dynamic pricing: +35% surge' :
               'Dynamic pricing: +15% adjustment'}
            </span>
          </div>
        </div>

        {/* Risk bar */}
        <div className="mt-4">
          <div className="h-2 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                risk?.level === 'Low' ? 'bg-accent-500' :
                risk?.level === 'High' ? 'bg-red-500' :
                'bg-amber-500'
              }`}
              style={{ width: `${risk?.score}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-surface-400 mt-1">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>
        </div>
      </div>

      {/* Success toast */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 glass-card !bg-accent-50 dark:!bg-accent-900/20 border-accent-200 dark:border-accent-800 animate-slide-up flex items-center gap-3">
          <div className="p-2 rounded-full bg-accent-100 dark:bg-accent-900/40">
            <Star size={18} className="text-accent-600 fill-accent-600" />
          </div>
          <div>
            <p className="font-semibold text-accent-700 dark:text-accent-400 text-sm">Plan purchased!</p>
            <p className="text-xs text-accent-600 dark:text-accent-500">Your {purchased} plan is now active.</p>
          </div>
        </div>
      )}

      {/* Plans grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {insurancePlans.map((plan, i) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            riskLevel={risk?.level}
            dynamicPrice={getDynamicPricing(plan.price, risk?.level)}
            onBuy={handleBuy}
            isActive={purchased === plan.name}
            delay={i * 100}
          />
        ))}
      </div>

      {/* Comparison note */}
      <div className="glass-card-static animate-slide-up text-center" style={{ animationDelay: '400ms' }}>
        <p className="text-sm text-surface-500 dark:text-surface-400">
          All plans include <span className="font-semibold text-surface-700 dark:text-surface-200">24/7 AI monitoring</span> and{' '}
          <span className="font-semibold text-surface-700 dark:text-surface-200">auto-renewal</span>. Cancel anytime.
        </p>
      </div>
    </div>
  );
}
