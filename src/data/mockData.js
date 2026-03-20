// ─── User ─────────────────────────────────────────────
export const mockUser = {
  id: 'USR-2847',
  name: 'Rahul Sharma',
  email: 'rahul.sharma@email.com',
  phone: '+91 98765 43210',
  avatar: null,
  platform: 'Zomato',
  zone: 'Koramangala, Bangalore',
  city: 'Bangalore',
  joinedDate: '2025-08-15',
  rating: 4.8,
  totalDeliveries: 1247,
  avgWeeklyEarnings: 4200,
  vehicleType: 'Two Wheeler',
};

// ─── Insurance Plans ──────────────────────────────────
export const insurancePlans = [
  {
    id: 'plan-basic',
    name: 'Basic Shield',
    price: 29,
    period: 'week',
    coverage: 2000,
    description: 'Essential income protection for new delivery partners',
    features: [
      'Weather disruption cover (up to ₹500/day)',
      'Accident protection (₹2,000)',
      'Basic AI risk alerts',
      'Manual claim filing',
    ],
    color: 'from-blue-500 to-cyan-500',
    popular: false,
  },
  {
    id: 'plan-pro',
    name: 'Pro Shield',
    price: 49,
    period: 'week',
    coverage: 5000,
    description: 'Comprehensive coverage for full-time delivery partners',
    features: [
      'All Basic Shield features',
      'Pollution & curfew cover (₹800/day)',
      'Enhanced coverage (₹5,000)',
      'Auto-triggered claims',
      'Priority support',
    ],
    color: 'from-primary-500 to-purple-600',
    popular: true,
  },
  {
    id: 'plan-elite',
    name: 'Elite Shield',
    price: 79,
    period: 'week',
    coverage: 10000,
    description: 'Premium protection with maximum coverage & benefits',
    features: [
      'All Pro Shield features',
      'Maximum coverage (₹10,000)',
      'Multi-platform support',
      'Festival surge protection',
      'Family emergency cover',
      'Dedicated account manager',
    ],
    color: 'from-amber-500 to-orange-600',
    popular: false,
  },
];

// ─── Active Policy ────────────────────────────────────
export const activePolicy = {
  id: 'POL-78234',
  plan: 'Pro Shield',
  startDate: '2026-03-17',
  endDate: '2026-03-23',
  premium: 49,
  coverageAmount: 5000,
  status: 'Active',
  autoRenew: true,
};

// ─── Claims ───────────────────────────────────────────
export const claims = [
  {
    id: 'CLM-4521',
    type: 'Heavy Rain',
    description: 'Heavy rainfall detected in Koramangala zone. Delivery operations impacted for 4 hours.',
    amount: 480,
    status: 'Paid',
    triggeredAt: '2026-03-19T14:30:00',
    resolvedAt: '2026-03-19T15:45:00',
    icon: 'cloud-rain',
  },
  {
    id: 'CLM-4518',
    type: 'Poor Air Quality',
    description: 'AQI exceeded 300 in HSR Layout. Health advisory issued, deliveries suspended.',
    amount: 350,
    status: 'Approved',
    triggeredAt: '2026-03-18T09:15:00',
    resolvedAt: '2026-03-18T11:00:00',
    icon: 'wind',
  },
  {
    id: 'CLM-4515',
    type: 'Heavy Rain',
    description: 'Severe waterlogging reported on Outer Ring Road. Routes blocked for 6 hours.',
    amount: 720,
    status: 'Paid',
    triggeredAt: '2026-03-15T16:00:00',
    resolvedAt: '2026-03-15T18:30:00',
    icon: 'cloud-rain',
  },
  {
    id: 'CLM-4510',
    type: 'Curfew / Bandh',
    description: 'Local bandh declared in Whitefield area. All commercial activities halted.',
    amount: 600,
    status: 'Paid',
    triggeredAt: '2026-03-12T06:00:00',
    resolvedAt: '2026-03-12T20:00:00',
    icon: 'alert-triangle',
  },
  {
    id: 'CLM-4505',
    type: 'Extreme Heat',
    description: 'Temperature exceeded 42°C. Heat advisory issued for outdoor workers.',
    amount: 400,
    status: 'Pending',
    triggeredAt: '2026-03-20T11:00:00',
    resolvedAt: null,
    icon: 'thermometer',
  },
];

// ─── Alerts ───────────────────────────────────────────
export const alerts = [
  {
    id: 'ALT-001',
    type: 'weather',
    severity: 'high',
    title: 'Heavy Rain Warning',
    message: 'IMD predicts heavy rainfall in Koramangala & BTM Layout areas between 2 PM – 8 PM today.',
    timestamp: '2026-03-20T08:00:00',
    active: true,
  },
  {
    id: 'ALT-002',
    type: 'pollution',
    severity: 'medium',
    title: 'Air Quality Alert',
    message: 'AQI levels rising in HSR Layout. Currently at 245 (Unhealthy). Mask recommended.',
    timestamp: '2026-03-20T07:30:00',
    active: true,
  },
  {
    id: 'ALT-003',
    type: 'traffic',
    severity: 'low',
    title: 'Traffic Advisory',
    message: 'Silk Board junction experiencing usual congestion. Consider alternate routes.',
    timestamp: '2026-03-20T09:00:00',
    active: true,
  },
];

// ─── Analytics Data ───────────────────────────────────
export const weeklyEarnings = [
  { week: 'Week 1', earnings: 3800, protected: 3200, claims: 0 },
  { week: 'Week 2', earnings: 4200, protected: 4200, claims: 480 },
  { week: 'Week 3', earnings: 3500, protected: 3500, claims: 720 },
  { week: 'Week 4', earnings: 4600, protected: 4600, claims: 0 },
  { week: 'Week 5', earnings: 3900, protected: 3900, claims: 350 },
  { week: 'Week 6', earnings: 4100, protected: 4100, claims: 600 },
  { week: 'Week 7', earnings: 4400, protected: 4400, claims: 0 },
  { week: 'Week 8', earnings: 3700, protected: 3700, claims: 400 },
];

export const claimsHistory = [
  { month: 'Oct', total: 2, amount: 960 },
  { month: 'Nov', total: 3, amount: 1540 },
  { month: 'Dec', total: 1, amount: 480 },
  { month: 'Jan', total: 4, amount: 2100 },
  { month: 'Feb', total: 2, amount: 1070 },
  { month: 'Mar', total: 3, amount: 1550 },
];

export const riskTrends = [
  { date: 'Mar 14', score: 35 },
  { date: 'Mar 15', score: 62 },
  { date: 'Mar 16', score: 45 },
  { date: 'Mar 17', score: 38 },
  { date: 'Mar 18', score: 71 },
  { date: 'Mar 19', score: 55 },
  { date: 'Mar 20', score: 68 },
];

// ─── Notifications ────────────────────────────────────
export const notifications = [
  {
    id: 'NOT-001',
    title: 'Claim Approved',
    message: 'Your claim CLM-4518 for ₹350 has been approved.',
    time: '2 hours ago',
    read: false,
    type: 'success',
  },
  {
    id: 'NOT-002',
    title: 'Weather Alert',
    message: 'Heavy rain expected in your zone today.',
    time: '3 hours ago',
    read: false,
    type: 'warning',
  },
  {
    id: 'NOT-003',
    title: 'Payout Completed',
    message: '₹480 transferred to your bank account.',
    time: '1 day ago',
    read: true,
    type: 'info',
  },
  {
    id: 'NOT-004',
    title: 'Policy Renewed',
    message: 'Your Pro Shield plan has been auto-renewed.',
    time: '3 days ago',
    read: true,
    type: 'info',
  },
];

// ─── Risk Score Simulator ─────────────────────────────
export const getRiskScore = () => {
  const scores = [
    { level: 'Low', score: Math.floor(Math.random() * 30) + 10, color: 'text-accent-500' },
    { level: 'Medium', score: Math.floor(Math.random() * 25) + 40, color: 'text-amber-500' },
    { level: 'High', score: Math.floor(Math.random() * 25) + 65, color: 'text-red-500' },
  ];
  const weights = [0.4, 0.35, 0.25];
  const rand = Math.random();
  if (rand < weights[0]) return scores[0];
  if (rand < weights[0] + weights[1]) return scores[1];
  return scores[2];
};

// ─── Dynamic Pricing ──────────────────────────────────
export const getDynamicPricing = (basePrice, riskLevel) => {
  const multipliers = { Low: 1.0, Medium: 1.15, High: 1.35 };
  const multiplier = multipliers[riskLevel] || 1.0;
  return Math.round(basePrice * multiplier);
};
