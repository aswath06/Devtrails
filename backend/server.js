const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');
require('dotenv').config();

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Email Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Helper function to send email notifications
const sendNotification = async (subject, text) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.NOTIFY_EMAIL,
      subject: subject,
      text: text
    });
    console.log(`Notification sent: ${subject}`);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

// JWT Middleware
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(403).json({ message: 'No token provided' });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Unauthorized' });
    req.user = decoded;
    next();
  });
};

const verifyAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
  next();
};

// --- AUTH ROUTES ---

// Signup Route
app.post('/api/signup', async (req, res) => {
  const { name, email, password, platform } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const [existingUsers] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const role = (email === process.env.ADMIN_EMAIL) ? 'admin' : 'user';

    await db.execute(
      'INSERT INTO users (name, email, password, platform, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, platform || 'Other', role]
    );

    await sendNotification(
      'New Account Created',
      `A new user has signed up:\nName: ${name}\nEmail: ${email}\nPlatform: ${platform}\nRole: ${role}`
    );

    res.status(201).json({ message: 'User created successfully', role });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login Route
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Missing email or password' });
  }

  try {
    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
       await sendNotification('Admin Login Detected', `Admin logged in:\nEmail: ${email}`);
      const token = jwt.sign({ email, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1h' });
      return res.status(200).json({ 
        message: 'Login successful', 
        token, 
        user: { name: 'Admin', email, role: 'admin' } 
      });
    }

    const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) return res.status(401).json({ message: 'Invalid credentials' });

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    await sendNotification('User Login Detected', `User logged in:\nName: ${user.name}\nEmail: ${user.email}\nRole: ${user.role}`);

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(200).json({ 
      message: 'Login successful', 
      token, 
      user: { id: user.id, name: user.name, email: user.email, role: user.role } 
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Current User Route
app.get('/api/auth/me', verifyToken, async (req, res) => {
  try {
    // If admin is logged in (from email in token)
    if (req.user.email === process.env.ADMIN_EMAIL) {
      return res.status(200).json({
        user: { name: 'Admin', email: req.user.email, role: 'admin' }
      });
    }

    // Otherwise fetch from DB
    const [users] = await db.execute('SELECT id, name, email, platform, role FROM users WHERE id = ?', [req.user.id]);
    if (users.length === 0) return res.status(404).json({ message: 'User not found' });

    res.status(200).json({ user: users[0] });
  } catch (error) {
    console.error('Auth check error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// --- ADMIN ROUTES ---

// Get Admin Dashboard Stats
app.get('/api/admin/stats', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const [stats] = await db.execute('SELECT * FROM admin_stats ORDER BY id DESC LIMIT 1');
    const [zones] = await db.execute('SELECT * FROM claims_by_zone'); // Assuming this exists or returns empty
    
    // Fallback Mock data for charts if DB is empty
    const weeklyLossRatios = [
      { week: 'W1', premiums: 294200, claims: 218400, ratio: 74.2 },
      { week: 'W2', premiums: 301500, claims: 258300, ratio: 85.7 },
      { week: 'W3', premiums: 287800, claims: 198700, ratio: 69.0 },
      { week: 'W4', premiums: 312400, claims: 267100, ratio: 85.5 },
    ];

    res.json({
      stats: stats[0] || {},
      weeklyLossRatios,
      claimsByZone: zones.length ? zones : [
        { zone: 'Koramangala', claims: 124, amount: 58200, risk: 'High' },
        { zone: 'HSR Layout', claims: 98, amount: 44100, risk: 'High' }
      ]
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Get Users
app.get('/api/admin/users', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const [users] = await db.execute('SELECT id, name, email, role, platform, created_at FROM users');
    res.json(Array.isArray(users) ? users : []);
  } catch (error) {
    console.error('Admin users fetch error:', error);
    res.status(200).json([]); // Return empty array even on error for UI stability
  }
});

// Admin: Create User
app.post('/api/admin/users', verifyToken, verifyAdmin, async (req, res) => {
  const { name, email, password, role, platform } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }

  try {
    // Check if user already exists
    const [existingUsers] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password || '123456', 10);
    await db.execute(
      'INSERT INTO users (name, email, password, role, platform) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, role || 'user', platform || 'Zomato']
    );
    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    console.error('Admin create user error:', error);
    res.status(500).json({ message: 'Server error: Could not create user' });
  }
});

// Admin: Create Plan
app.post('/api/admin/plans', verifyToken, verifyAdmin, async (req, res) => {
  const { name, price, coverage, description, features, color } = req.body;
  try {
    const featStr = Array.isArray(features) ? JSON.stringify(features) : JSON.stringify([]);
    await db.execute(
      'INSERT INTO insurance_plans (name, price, coverage, description, features, color) VALUES (?, ?, ?, ?, ?, ?)',
      [name, price, coverage, description, featStr, color || 'from-blue-500 to-cyan-500']
    );
    res.status(201).json({ message: 'Plan created successfully' });
  } catch (error) {
    console.error('Admin create plan error:', error);
    res.status(500).json({ message: 'Server error: Could not create plan' });
  }
});

// --- USER ROUTES ---

// Get User Dashboard Data
app.get('/api/user/dashboard', verifyToken, async (req, res) => {
  try {
    const [users] = await db.execute('SELECT name, email, platform, role, rating, zone FROM users WHERE id = ?', [req.user.id || 0]);
    const [policies] = await db.execute('SELECT ip.name, ip.coverage FROM user_policies up JOIN insurance_plans ip ON up.plan_id = ip.id WHERE up.user_id = ? AND up.status = "Active"', [req.user.id || 0]);
    
    res.json({
      user: users[0] || { name: 'Worker', platform: 'N/A' },
      activePolicy: policies[0] || null,
      alerts: [],
      weeklyEarnings: [
        { week: 'Week 1', earnings: 3800, protected: 3200 },
        { week: 'Week 2', earnings: 4200, protected: 4200 },
        { week: 'Week 3', earnings: 3500, protected: 3500 },
        { week: 'Week 4', earnings: 4600, protected: 4600 }
      ],
      claims: []
    });
  } catch (error) {
    console.error('User dashboard error:', error);
    res.status(200).json({ user: {}, alerts: [], weeklyEarnings: [], claims: [] });
  }
});

// Get All Plans
app.get('/api/plans', async (req, res) => {
  try {
    const [plans] = await db.execute('SELECT * FROM insurance_plans');
    const safePlans = (Array.isArray(plans) ? plans : []).map(p => {
        let parsedFeatures = [];
        try {
            parsedFeatures = typeof p.features === 'string' ? JSON.parse(p.features) : (p.features || []);
        } catch (e) {
            parsedFeatures = [];
        }
        return { ...p, features: parsedFeatures };
    });
    res.json(safePlans);
  } catch (error) {
    console.error('Plans fetch error:', error);
    res.status(200).json([]);
  }
});

// Buy a Plan
app.post('/api/user/buy-plan', verifyToken, async (req, res) => {
  const { planId } = req.body;
  try {
    const [plan] = await db.execute('SELECT * FROM insurance_plans WHERE id = ?', [planId]);
    if (!plan.length) return res.status(404).json({ message: 'Plan not found' });

    await db.execute('UPDATE user_policies SET status = "Expired" WHERE user_id = ?', [req.user.id]);
    
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 7);

    await db.execute(
      'INSERT INTO user_policies (user_id, plan_id, status, start_date, end_date, premium, coverage_amount) VALUES (?, ?, "Active", ?, ?, ?, ?)',
      [req.user.id, planId, startDate, endDate, plan[0].price, plan[0].coverage]
    );

    res.json({ message: 'Plan purchased successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.listen(PORT, () => {
    console.log(`🚀 SERVER SUCCESS: Listening on port ${PORT}`);
    console.log(`📡 CORS ALLOWED: ${allowedOrigins.join(', ')}`);
});
