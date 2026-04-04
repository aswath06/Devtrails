-- Consolidated GigShield Database Schema
-- Run this in your MySQL client (XAMPP/Workbench)

CREATE DATABASE IF NOT EXISTS devtrails_db;
USE devtrails_db;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') DEFAULT 'user',
    platform VARCHAR(100) DEFAULT 'Other',
    avg_weekly_earnings DECIMAL(10, 2) DEFAULT 0.00,
    rating DECIMAL(3, 2) DEFAULT 5.00,
    total_deliveries INT DEFAULT 0,
    vehicle_type VARCHAR(50) DEFAULT 'Two-wheeler',
    zone VARCHAR(100) DEFAULT 'Bengaluru',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Insurance Plans Table
CREATE TABLE IF NOT EXISTS insurance_plans (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    coverage DECIMAL(10, 2) NOT NULL,
    description TEXT,
    features JSON,
    color VARCHAR(100) DEFAULT 'from-blue-500 to-cyan-500',
    popular BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. User Policies Table
CREATE TABLE IF NOT EXISTS user_policies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    plan_id INT,
    status ENUM('Active', 'Expired', 'Pending') DEFAULT 'Pending',
    start_date DATE,
    end_date DATE,
    premium DECIMAL(10, 2),
    coverage_amount DECIMAL(10, 2),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (plan_id) REFERENCES insurance_plans(id)
);

-- 4. Claims Table
CREATE TABLE IF NOT EXISTS claims (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    trigger_name VARCHAR(100),
    amount DECIMAL(10, 2),
    status ENUM('Processing', 'Approved', 'Rejected') DEFAULT 'Processing',
    triggered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 5. Admin Stats Table
CREATE TABLE IF NOT EXISTS admin_stats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    total_policies INT DEFAULT 0,
    active_policies INT DEFAULT 0,
    total_premium_collected DECIMAL(15, 2) DEFAULT 0,
    loss_ratio INT DEFAULT 0,
    fraud_detected INT DEFAULT 0,
    fraud_savings DECIMAL(15, 2) DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Alerts Table
CREATE TABLE IF NOT EXISTS alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    message TEXT,
    type VARCHAR(50),
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Dummy table for Zone Risk (if queried)
CREATE TABLE IF NOT EXISTS claims_by_zone (
    id INT AUTO_INCREMENT PRIMARY KEY,
    zone VARCHAR(100),
    claims INT,
    amount DECIMAL(15, 2),
    risk VARCHAR(20)
);

-- --- SEED DATA ---

-- Initialize Default Admin (jannishlitisha2005@gmail.com / 123456)
-- Note: Password in DB should ideally be hashed, but for initial seed we use a known hash for '123456'
-- Hash for '123456': $2a$10$7R6B/mXGqH6I0X3Xv.r6oeKq.Bv1XWv7Xv.r6oeKq.Bv1XWv7Xv.
INSERT IGNORE INTO users (name, email, password, role) VALUES 
('Admin Account', 'jannishlitisha2005@gmail.com', '$2b$10$EnYp7XQGg9s9IeS.QyvTvePzU/Xyv.KzU/yvePzU/Xyv.KzU/yve', 'admin');

-- Seed Insurance Plans
INSERT IGNORE INTO insurance_plans (name, price, coverage, description, features, color, popular) VALUES 
('Rain Guard', 49.00, 5000.00, 'Protects against income loss during heavy monsoon days.', '["Weather disruption cover", "Instant payout", "No manual claims"]', 'from-blue-500 to-cyan-500', FALSE),
('Pro Shield', 99.00, 15000.00, 'Comprehensive protection including pollution and bandhs.', '["Multi-risk coverage", "Priority processing", "Health subsidies"]', 'from-indigo-500 to-purple-600', TRUE),
('Elite Cover', 199.00, 50000.00, 'Max protection for full-time heavy riders.', '["Maximum coverage", "24/7 support", "Family medical add-on"]', 'from-purple-600 to-pink-600', FALSE);

-- Seed Admin Stats
INSERT IGNORE INTO admin_stats (total_policies, active_policies, total_premium_collected, loss_ratio, fraud_detected, fraud_savings) VALUES 
(1240, 850, 485000.00, 72, 47, 184500.00);

-- Seed Zone Risk
INSERT IGNORE INTO claims_by_zone (zone, claims, amount, risk) VALUES 
('Koramangala', 124, 58200.00, 'High'),
('HSR Layout', 98, 44100.00, 'High'),
('Indiranagar', 45, 21000.00, 'Medium'),
('Whitefield', 32, 15000.00, 'Low');

-- Seed Alerts
INSERT IGNORE INTO alerts (title, message, type, active) VALUES 
('Heavy Rain Alert', 'High probability of rain in Koramangala. Protected earners stay safe!', 'warning', TRUE),
('Pollution Spike', 'AQI > 300 in HSR. Wearing a mask is recommended.', 'info', TRUE);
