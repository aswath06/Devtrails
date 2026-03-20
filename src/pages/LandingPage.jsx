import { Link } from 'react-router-dom';
import {
  Zap,
  Shield,
  Brain,
  CreditCard,
  CloudRain,
  Users,
  ArrowRight,
  CheckCircle2,
  Star,
  ChevronRight,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI Risk Prediction',
    description: 'Real-time weather, pollution & traffic analysis to predict disruptions before they happen.',
    color: 'from-purple-500 to-violet-600',
  },
  {
    icon: Zap,
    title: 'Instant Payouts',
    description: 'Auto-triggered claims with instant payouts directly to your bank account.',
    color: 'from-primary-500 to-primary-600',
  },
  {
    icon: Shield,
    title: 'Fraud Detection',
    description: 'Advanced AI ensures genuine claims are processed while preventing misuse.',
    color: 'from-accent-500 to-accent-600',
  },
  {
    icon: CloudRain,
    title: 'Weather Protection',
    description: 'Coverage for rain, extreme heat, poor air quality & natural disasters.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: CreditCard,
    title: 'Affordable Plans',
    description: 'Plans starting at just ₹29/week. Pay only for the coverage you need.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Users,
    title: 'Multi-Platform',
    description: 'Works across Zomato, Swiggy, Amazon Flex, Dunzo & more platforms.',
    color: 'from-rose-500 to-pink-600',
  },
];

const stats = [
  { value: '50K+', label: 'Active Partners' },
  { value: '₹2Cr+', label: 'Claims Paid' },
  { value: '< 2hr', label: 'Avg Payout Time' },
  { value: '4.8★', label: 'User Rating' },
];

const testimonials = [
  {
    name: 'Vikram K.',
    platform: 'Zomato',
    text: 'Got ₹480 payout within 2 hours when heavy rain stopped my deliveries. No paperwork needed!',
    rating: 5,
  },
  {
    name: 'Priya M.',
    platform: 'Swiggy',
    text: 'The AI alerts help me plan my day better. Best investment for delivery partners.',
    rating: 5,
  },
  {
    name: 'Arjun S.',
    platform: 'Amazon Flex',
    text: 'Auto-triggered claims are amazing. I got paid even before I realized my area was affected.',
    rating: 4,
  },
];

export default function LandingPage() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-surface-200 dark:border-surface-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
                <Zap size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold text-surface-900 dark:text-white">
                Gig<span className="text-gradient">Shield</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              >
                {darkMode ? <Sun size={18} className="text-surface-400" /> : <Moon size={18} className="text-surface-400" />}
              </button>
              <Link to="/login" className="text-sm font-medium text-surface-600 dark:text-surface-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Login
              </Link>
              <Link to="/signup" className="btn-primary text-sm !px-4 !py-2">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* BG decorations */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary-500/5 to-transparent rounded-full" />

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6 animate-fade-in">
            <Zap size={14} />
            AI-Powered Parametric Insurance
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-surface-900 dark:text-white leading-tight mb-6 animate-slide-up">
            Income Protection
            <br />
            for{' '}
            <span className="text-gradient">Gig Workers</span>
          </h1>

          <p className="text-lg sm:text-xl text-surface-600 dark:text-surface-300 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
            Automatic, affordable insurance that protects your earnings when weather, pollution, or disruptions stop your deliveries. Powered by AI — no paperwork needed.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Link to="/signup" className="btn-primary text-base flex items-center gap-2 !px-8 !py-4">
              Get Started Free <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn-secondary text-base flex items-center gap-2 !px-8 !py-4">
              View Plans <ChevronRight size={18} />
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 animate-slide-up" style={{ animationDelay: '300ms' }}>
            {stats.map((stat, i) => (
              <div key={i} className="glass-card !p-4 text-center">
                <p className="text-2xl font-extrabold text-gradient">{stat.value}</p>
                <p className="text-xs text-surface-500 dark:text-surface-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-surface-100/50 dark:bg-surface-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-surface-600 dark:text-surface-400 max-w-xl mx-auto">
              Three simple steps to protect your gig income
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Sign Up', desc: 'Register in under 2 minutes with just your name, platform & zone.' },
              { step: '02', title: 'Choose a Plan', desc: 'Pick a weekly plan that fits your budget. Starting at just ₹29/week.' },
              { step: '03', title: 'Get Protected', desc: 'AI monitors disruptions 24/7. Claims trigger automatically — instant payouts.' },
            ].map((item, i) => (
              <div key={i} className="glass-card text-center group animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white text-xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-surface-600 dark:text-surface-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white mb-4">
              Why Choose <span className="text-gradient">GigShield</span>?
            </h2>
            <p className="text-surface-600 dark:text-surface-400 max-w-xl mx-auto">
              Built specifically for India's gig workforce, powered by cutting-edge AI
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="glass-card group animate-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon size={22} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-surface-100/50 dark:bg-surface-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white mb-4">
              Trusted by Delivery Partners
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-surface-600 dark:text-surface-300 mb-4 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-xs font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-surface-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-surface-400">{t.platform}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 gradient-hero" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%221%22%20cy%3D%221%22%20r%3D%221%22%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%2F%3E%3C%2Fsvg%3E')] opacity-50" />
            <div className="relative p-8 sm:p-12 text-center text-white">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Start Protecting Your Income Today
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                Join 50,000+ delivery partners who trust GigShield for their income protection.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:bg-surface-50 transition-all duration-300 active:scale-95"
              >
                Get Started – It's Free <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-200 dark:border-surface-800 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-primary-500" />
            <span className="text-sm font-semibold text-surface-900 dark:text-white">GigShield</span>
          </div>
          <p className="text-xs text-surface-400">
            © 2026 GigShield. AI-Powered Parametric Insurance for Gig Workers.
          </p>
          <div className="flex gap-4 text-xs text-surface-400">
            <a href="#" className="hover:text-primary-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-primary-500 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
