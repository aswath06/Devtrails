import { useState, useEffect } from 'react';
import {
  User, Mail, Phone, MapPin, Truck, Star, Shield,
  Calendar, CreditCard, RefreshCw, Edit3, CheckCircle2,
} from 'lucide-react';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { useAuth } from '../context/AuthContext';
import { API_BASE_URL } from '../config/api';

export default function ProfilePage() {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/user/dashboard`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton type="card" count={2} />
      </div>
    );
  }

  const user = data?.user || authUser;
  const activePolicy = data?.activePolicy;

  const infoItems = [
    { icon: Mail, label: 'Email', value: user?.email },
    { icon: MapPin, label: 'Work Zone', value: user?.zone || 'Bengaluru' },
    { icon: Truck, label: 'Platform', value: user?.platform },
    { icon: Star, label: 'Rating', value: `${user?.rating || '4.8'} / 5.0` },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Profile</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Your account details and policy information from the backend
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="glass-card-static text-center animate-slide-up">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-primary-500/30">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-accent-500 rounded-lg flex items-center justify-center shadow-md">
                <CheckCircle2 size={14} className="text-white" />
              </div>
            </div>
            <h2 className="text-xl font-bold text-surface-900 dark:text-white">{user?.name}</h2>
            <p className="text-sm text-surface-500 dark:text-surface-400 mt-0.5">{user?.role === 'admin' ? 'Administrator' : `${user?.platform} Delivery Partner`}</p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card-static animate-slide-up" style={{ animationDelay: '100ms' }}>
            <h3 className="font-semibold text-surface-900 dark:text-white mb-4 flex items-center gap-2">
              <User size={18} className="text-primary-500" />
              Information
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {infoItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                  <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
                    <item.icon size={16} className="text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-surface-400">{item.label}</p>
                    <p className="text-sm font-medium text-surface-900 dark:text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {activePolicy ? (
            <div className="glass-card-static animate-slide-up" style={{ animationDelay: '200ms' }}>
              <h3 className="font-semibold text-surface-900 dark:text-white mb-4 flex items-center gap-2">
                <Shield size={18} className="text-accent-500" />
                Active Policy
              </h3>
              <div className="p-4 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-white/70">Plan</p>
                    <p className="text-xl font-bold">{activePolicy.name}</p>
                  </div>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold backdrop-blur-sm">
                    Active
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-white/60">Coverage</p>
                    <p className="text-sm font-semibold">₹{activePolicy.coverage_amount?.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card-static animate-slide-up" style={{ animationDelay: '200ms' }}>
              <p className="text-sm text-surface-500 dark:text-surface-400 italic">No active policy found. Upgrade in the Insurance Plans section.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
