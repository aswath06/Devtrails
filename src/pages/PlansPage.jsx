import { useState, useEffect } from 'react';
import { Shield, Activity, Star } from 'lucide-react';
import { API_BASE_URL } from '../config/api';
import { useAuth } from '../context/AuthContext';
import PlanCard from '../components/ui/PlanCard';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';

export default function PlansPage() {
  const [loading, setLoading] = useState(true);
  const [plans, setPlans] = useState([]);
  const [activePlan, setActivePlan] = useState(null);
  const [risk, setRisk] = useState({ level: 'Low', score: 24, color: 'text-accent-500' });
  const [showSuccess, setShowSuccess] = useState(false);
  const [purchasedName, setPurchasedName] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const [pRes, dRes] = await Promise.all([
          fetch(`${API_BASE_URL}/plans`),
          fetch(`${API_BASE_URL}/user/dashboard`, {
            headers: { 'Authorization': `Bearer ${token}` }
          })
        ]);
        const pData = await pRes.json();
        const dData = await dRes.json();

        setPlans(pData);
        setActivePlan(dData.activePolicy?.name || null);

        // Dynamic risk simulation (or get from backend if available)
        const score = Math.floor(Math.random() * 40) + 10;
        setRisk({
          level: score < 30 ? 'Low' : score < 60 ? 'Medium' : 'High',
          score,
          color: score < 30 ? 'text-accent-500' : score < 60 ? 'text-amber-500' : 'text-red-500'
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleBuy = async (plan) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE_URL}/user/buy-plan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ planId: plan.id })
      });
      if (!res.ok) throw new Error('Purchase failed');

      setActivePlan(plan.name);
      setPurchasedName(plan.name);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <LoadingSkeleton type="card" count={3} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Insurance Plans</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Choose the right coverage for your needs. Powered by live backend data.
        </p>
      </div>

      <div className="glass-card-static animate-slide-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl bg-surface-100 dark:bg-surface-800`}>
              <Activity size={22} className={risk.color} />
            </div>
            <div>
              <p className="text-sm text-surface-500 dark:text-surface-400">Current AI Risk Assessment</p>
              <p className="text-lg font-bold text-surface-900 dark:text-white">
                {risk.level} Risk <span className="text-sm font-normal text-surface-400">(Score: {risk.score}/100)</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-primary-500" />
            <span className="text-sm text-surface-600 dark:text-surface-300">
              {risk.level === 'Low' ? 'Standard pricing applies' : 'Dynamic pricing adjustments active'}
            </span>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 glass-card !bg-accent-50 dark:!bg-accent-900/20 border-accent-200 dark:border-accent-800 animate-slide-up flex items-center gap-3">
          <div className="p-2 rounded-full bg-accent-100 dark:bg-accent-900/40">
            <Star size={18} className="text-accent-600 fill-accent-600" />
          </div>
          <div>
            <p className="font-semibold text-accent-700 dark:text-accent-400 text-sm">Plan purchased!</p>
            <p className="text-xs text-accent-600 dark:text-accent-500">Your {purchasedName} plan is now active.</p>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan, i) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            riskLevel={risk.level}
            dynamicPrice={plan.price} // Simplified for now, backend could provide surged price
            onBuy={handleBuy}
            isActive={activePlan === plan.name}
            delay={i * 100}
          />
        ))}
      </div>
    </div>
  );
}
