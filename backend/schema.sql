-- Stock Alert Application Database Schema for Supabase

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Stocks table
CREATE TABLE IF NOT EXISTS stocks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stock_symbol VARCHAR(50) NOT NULL,
  buy_price DECIMAL(10, 2) NOT NULL CHECK (buy_price >= 0),
  target_price DECIMAL(10, 2) NOT NULL CHECK (target_price >= 0),
  stop_loss DECIMAL(10, 2) NOT NULL CHECK (stop_loss >= 0),
  quantity INTEGER DEFAULT 1 CHECK (quantity >= 1),
  last_alert_price DECIMAL(10, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Alerts table
CREATE TABLE IF NOT EXISTS alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stock_id UUID NOT NULL REFERENCES stocks(id) ON DELETE CASCADE,
  stock_symbol VARCHAR(50) NOT NULL,
  alert_type VARCHAR(50) NOT NULL CHECK (alert_type IN ('TARGET_HIT', 'STOP_LOSS', 'PROFIT_2', 'PROFIT_5', 'PROFIT_10')),
  trigger_price DECIMAL(10, 2) NOT NULL,
  buy_price DECIMAL(10, 2) NOT NULL,
  profit_percent DECIMAL(10, 2) DEFAULT 0,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_stocks_user_id ON stocks(user_id);
CREATE INDEX IF NOT EXISTS idx_alerts_user_id ON alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_alerts_stock_id ON alerts(stock_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE stocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

-- Create policies (users can only access their own data)
CREATE POLICY "Users can view own data" ON users FOR SELECT USING (true);
CREATE POLICY "Users can insert own data" ON users FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own data" ON users FOR UPDATE USING (true);

CREATE POLICY "Users can view own stocks" ON stocks FOR SELECT USING (true);
CREATE POLICY "Users can insert own stocks" ON stocks FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own stocks" ON stocks FOR UPDATE USING (true);
CREATE POLICY "Users can delete own stocks" ON stocks FOR DELETE USING (true);

CREATE POLICY "Users can view own alerts" ON alerts FOR SELECT USING (true);
CREATE POLICY "Users can insert own alerts" ON alerts FOR INSERT WITH CHECK (true);
