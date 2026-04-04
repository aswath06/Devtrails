import { useState, useEffect } from 'react';
import { UserPlus, ShieldPlus, Users, Layout, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../config/api';

export default function AdminManagementPage() {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  // Form states
  const [userForm, setUserForm] = useState({ name: '', email: '', password: '', role: 'user', platform: 'Zomato' });
  const [planForm, setPlanForm] = useState({ name: '', price: '', coverage: '', description: '', features: '', color: 'from-blue-500 to-cyan-500' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const [uRes, pRes] = await Promise.all([
        fetch(`${API_BASE_URL}/admin/users`, { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch(`${API_BASE_URL}/plans`)
      ]);
      const uData = await uRes.json();
      const pData = await pRes.json();
      setUsers(uData);
      setPlans(pData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE_URL}/admin/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(userForm)
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create user');
      
      setMessage({ type: 'success', text: 'User created successfully!' });
      setUserForm({ name: '', email: '', password: '', role: 'user', platform: 'Zomato' });
      fetchData();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE_URL}/admin/plans`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ ...planForm, features: planForm.features.split('\n').filter(f => f.trim()) })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create plan');
      
      setMessage({ type: 'success', text: 'Plan created successfully!' });
      setPlanForm({ name: '', price: '', coverage: '', description: '', features: '', color: 'from-blue-500 to-cyan-500' });
      fetchData();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  // Safe mapping helpers
  const safeUsers = Array.isArray(users) ? users : [];
  const safePlans = Array.isArray(plans) ? plans : [];

  return (
    <div className="space-y-8 max-w-6xl mx-auto p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/admin-dashboard" className="p-2 rounded-xl bg-surface-100 dark:bg-surface-800 text-surface-600 hover:bg-surface-200 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Admin Management</h1>
            <p className="text-sm text-surface-500 dark:text-surface-400">Manage your workforce and protection plans</p>
          </div>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-xl flex items-center gap-3 animate-slide-up ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <p className="text-sm font-medium">{message.text}</p>
          <button onClick={() => setMessage(null)} className="ml-auto text-sm opacity-70 hover:opacity-100">Dismiss</button>
        </div>
      )}

      {!Array.isArray(users) && !loading && (
        <div className="p-4 bg-amber-50 text-amber-700 border border-amber-200 rounded-xl flex items-center gap-3">
          <AlertCircle size={18} />
          <p className="text-sm">Server connection lost. Showing offline state.</p>
        </div>
      )}

      <div className="flex gap-2 p-1 bg-surface-100 dark:bg-surface-800 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'users' ? 'bg-white dark:bg-surface-700 text-primary-600 shadow-sm' : 'text-surface-500 hover:text-surface-700'}`}
        >
          <Users size={16} /> Users
        </button>
        <button
          onClick={() => setActiveTab('plans')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'plans' ? 'bg-white dark:bg-surface-700 text-primary-600 shadow-sm' : 'text-surface-500 hover:text-surface-700'}`}
        >
          <Layout size={16} /> Insurance Plans
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-1">
          <div className="glass-card sticky top-8">
            <h2 className="text-lg font-bold text-surface-900 dark:text-white mb-6 flex items-center gap-2">
              {activeTab === 'users' ? <UserPlus size={20} className="text-primary-500" /> : <ShieldPlus size={20} className="text-primary-500" />}
              {activeTab === 'users' ? 'Create New User' : 'Create New Plan'}
            </h2>

            {activeTab === 'users' ? (
              <form onSubmit={handleCreateUser} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-surface-500 mb-1.5 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    required
                    value={userForm.name}
                    onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                    className="input-field"
                    placeholder="e.g. Rahul Sharma"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-surface-500 mb-1.5 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    value={userForm.email}
                    onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                    className="input-field"
                    placeholder="rahul@email.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-surface-500 mb-1.5 uppercase tracking-wider">Default Password</label>
                  <input
                    type="password"
                    required
                    value={userForm.password}
                    onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                    className="input-field"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-surface-500 mb-1.5 uppercase tracking-wider">Role</label>
                  <select
                    value={userForm.role}
                    onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                    className="input-field"
                  >
                    <option value="user">Worker (User)</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary w-full py-3 mt-4">Create User</button>
              </form>
            ) : (
              <form onSubmit={handleCreatePlan} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-surface-500 mb-1.5 uppercase tracking-wider">Plan Name</label>
                  <input
                    type="text"
                    required
                    value={planForm.name}
                    onChange={(e) => setPlanForm({ ...planForm, name: e.target.value })}
                    className="input-field"
                    placeholder="e.g. Ultra Shield"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-surface-500 mb-1.5 uppercase tracking-wider">Price (₹)</label>
                    <input
                      type="number"
                      required
                      value={planForm.price}
                      onChange={(e) => setPlanForm({ ...planForm, price: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-surface-500 mb-1.5 uppercase tracking-wider">Coverage (₹)</label>
                    <input
                      type="number"
                      required
                      value={planForm.coverage}
                      onChange={(e) => setPlanForm({ ...planForm, coverage: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-surface-500 mb-1.5 uppercase tracking-wider">Features (One per line)</label>
                  <textarea
                    required
                    value={planForm.features}
                    onChange={(e) => setPlanForm({ ...planForm, features: e.target.value })}
                    className="input-field min-h-[100px]"
                    placeholder="Weather cover&#10;Pollution cover"
                  />
                </div>
                <button type="submit" className="btn-primary w-full py-3 mt-4">Create Plan</button>
              </form>
            )}
          </div>
        </div>

        {/* List Column */}
        <div className="lg:col-span-2 space-y-6">
          {activeTab === 'users' ? (
            <div className="glass-card-static">
              <h2 className="text-lg font-bold text-surface-900 dark:text-white mb-6 flex items-center justify-between">
                Existing Users
                <span className="text-xs font-normal text-surface-400">{safeUsers.length} total</span>
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-surface-200 dark:border-surface-700">
                      <th className="text-left py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">User</th>
                      <th className="text-left py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Role</th>
                      <th className="text-left py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Platform</th>
                      <th className="text-right py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {safeUsers.map((u) => (
                      <tr key={u.id} className="border-b border-surface-100 dark:border-surface-800 hover:bg-surface-50 transition-colors">
                        <td className="py-4">
                          <div className="font-semibold text-surface-900 dark:text-white">{u.name}</div>
                          <div className="text-xs text-surface-500">{u.email}</div>
                        </td>
                        <td className="py-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-4 text-surface-600 dark:text-surface-400">{u.platform}</td>
                        <td className="py-4 text-right text-surface-400 text-xs">{u.created_at ? new Date(u.created_at).toLocaleDateString() : 'N/A'}</td>
                      </tr>
                    ))}
                    {safeUsers.length === 0 && (
                      <tr>
                        <td colSpan="4" className="py-8 text-center text-surface-500 italic">No users found or server unreachable.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-6">
              {safePlans.map((p) => (
                <div key={p.id} className="glass-card animate-slide-up">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color || 'from-primary-500 to-primary-600'} text-white flex items-center justify-center mb-4`}>
                    <ShieldPlus size={20} />
                  </div>
                  <h3 className="font-bold text-surface-900 dark:text-white mb-1">{p.name}</h3>
                  <div className="text-xl font-bold text-primary-600 mb-4">₹{p.price}<span className="text-xs font-normal text-surface-400">/week</span></div>
                  <ul className="space-y-2 mb-6">
                    {Array.isArray(p.features) ? p.features.map((f, i) => (
                      <li key={i} className="text-xs text-surface-600 dark:text-surface-400 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                        {f}
                      </li>
                    )) : (
                      <li className="text-xs text-surface-400 italic">No features listed</li>
                    )}
                  </ul>
                  <div className="pt-4 border-t border-surface-100 dark:border-surface-800 text-xs text-surface-400">
                    Coverage: ₹{p.coverage?.toLocaleString() || '0'}
                  </div>
                </div>
              ))}
              {safePlans.length === 0 && (
                <div className="col-span-2 p-8 text-center text-surface-500 italic bg-surface-50 dark:bg-surface-800/50 rounded-2xl">
                  No insurance plans available.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
