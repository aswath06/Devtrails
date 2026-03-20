import { useState, useEffect } from 'react';
import {
  User, Mail, Phone, MapPin, Truck, Star, Shield,
  Calendar, CreditCard, RefreshCw, Edit3, CheckCircle2,
} from 'lucide-react';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { useAuth } from '../context/AuthContext';
import { activePolicy } from '../data/mockData';

export default function ProfilePage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton type="card" count={2} />
        <LoadingSkeleton type="list" count={4} />
      </div>
    );
  }

  const infoItems = [
    { icon: Mail, label: 'Email', value: user?.email },
    { icon: Phone, label: 'Phone', value: user?.phone },
    { icon: MapPin, label: 'Work Zone', value: `${user?.zone}` },
    { icon: Truck, label: 'Platform', value: user?.platform },
    { icon: Star, label: 'Rating', value: `${user?.rating} / 5.0` },
    { icon: Calendar, label: 'Member Since', value: new Date(user?.joinedDate).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Profile</h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Your account details and policy information
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile card */}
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
            <p className="text-sm text-surface-500 dark:text-surface-400 mt-0.5">{user?.platform} Delivery Partner</p>
            <div className="flex items-center justify-center gap-1 mt-2">
              <Star size={14} className="text-amber-400 fill-amber-400" />
              <span className="text-sm font-semibold text-surface-700 dark:text-surface-200">{user?.rating}</span>
              <span className="text-xs text-surface-400">({user?.totalDeliveries} deliveries)</span>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-surface-500 dark:text-surface-400">Vehicle</span>
                <span className="text-xs font-semibold text-surface-700 dark:text-surface-200">{user?.vehicleType}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-surface-500 dark:text-surface-400">City</span>
                <span className="text-xs font-semibold text-surface-700 dark:text-surface-200">{user?.city}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-surface-500 dark:text-surface-400">ID</span>
                <span className="text-xs font-mono text-surface-400">{user?.id}</span>
              </div>
            </div>

            <button className="btn-secondary w-full mt-4 flex items-center justify-center gap-2 !py-2.5 text-sm">
              <Edit3 size={14} /> Edit Profile
            </button>
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal info */}
          <div className="glass-card-static animate-slide-up" style={{ animationDelay: '100ms' }}>
            <h3 className="font-semibold text-surface-900 dark:text-white mb-4 flex items-center gap-2">
              <User size={18} className="text-primary-500" />
              Personal Information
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

          {/* Policy details */}
          <div className="glass-card-static animate-slide-up" style={{ animationDelay: '200ms' }}>
            <h3 className="font-semibold text-surface-900 dark:text-white mb-4 flex items-center gap-2">
              <Shield size={18} className="text-accent-500" />
              Active Policy
            </h3>
            <div className="p-4 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-white/70">Plan</p>
                  <p className="text-xl font-bold">{activePolicy.plan}</p>
                </div>
                <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold backdrop-blur-sm">
                  {activePolicy.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-white/60">Policy ID</p>
                  <p className="text-sm font-semibold font-mono">{activePolicy.id}</p>
                </div>
                <div>
                  <p className="text-xs text-white/60">Coverage</p>
                  <p className="text-sm font-semibold">₹{activePolicy.coverageAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-white/60">Period</p>
                  <p className="text-sm font-semibold">
                    {new Date(activePolicy.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} — {new Date(activePolicy.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/60">Premium</p>
                  <p className="text-sm font-semibold">₹{activePolicy.premium}/week</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/20 text-xs text-white/70">
                <RefreshCw size={12} />
                Auto-renewal is {activePolicy.autoRenew ? 'enabled' : 'disabled'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
