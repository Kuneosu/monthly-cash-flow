-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create cash_flow_users table (extends auth.users)
CREATE TABLE IF NOT EXISTS cash_flow_users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  timezone TEXT DEFAULT 'Asia/Seoul'::text NOT NULL,
  currency TEXT DEFAULT 'KRW'::text NOT NULL
);

-- Create cash_flow_categories table
CREATE TABLE IF NOT EXISTS cash_flow_categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  user_id UUID REFERENCES cash_flow_users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  color TEXT DEFAULT '#6B7280'::text NOT NULL,
  icon TEXT DEFAULT 'folder'::text NOT NULL,
  type TEXT CHECK (type IN ('income', 'expense')) NOT NULL,
  is_default BOOLEAN DEFAULT false NOT NULL,
  UNIQUE(user_id, name, type)
);

-- Create cash_flow_transactions table
CREATE TABLE IF NOT EXISTS cash_flow_transactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  user_id UUID REFERENCES cash_flow_users(id) ON DELETE CASCADE NOT NULL,
  category_id UUID REFERENCES cash_flow_categories(id) ON DELETE SET NULL,
  amount DECIMAL(15,2) NOT NULL CHECK (amount > 0),
  description TEXT NOT NULL,
  transaction_date DATE NOT NULL,
  type TEXT CHECK (type IN ('income', 'expense')) NOT NULL,
  payment_method TEXT,
  tags TEXT[],
  receipt_url TEXT
);

-- Create cash_flow_budgets table
CREATE TABLE IF NOT EXISTS cash_flow_budgets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  user_id UUID REFERENCES cash_flow_users(id) ON DELETE CASCADE NOT NULL,
  category_id UUID REFERENCES cash_flow_categories(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(15,2) NOT NULL CHECK (amount > 0),
  period TEXT CHECK (period IN ('weekly', 'monthly', 'yearly')) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT true NOT NULL,
  UNIQUE(user_id, category_id, period, start_date)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_cash_flow_users_email ON cash_flow_users(email);
CREATE INDEX IF NOT EXISTS idx_cash_flow_categories_user_id ON cash_flow_categories(user_id);
CREATE INDEX IF NOT EXISTS idx_cash_flow_categories_type ON cash_flow_categories(type);
CREATE INDEX IF NOT EXISTS idx_cash_flow_transactions_user_id ON cash_flow_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_cash_flow_transactions_category_id ON cash_flow_transactions(category_id);
CREATE INDEX IF NOT EXISTS idx_cash_flow_transactions_date ON cash_flow_transactions(transaction_date);
CREATE INDEX IF NOT EXISTS idx_cash_flow_transactions_type ON cash_flow_transactions(type);
CREATE INDEX IF NOT EXISTS idx_cash_flow_budgets_user_id ON cash_flow_budgets(user_id);
CREATE INDEX IF NOT EXISTS idx_cash_flow_budgets_category_id ON cash_flow_budgets(category_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_cash_flow_users_updated_at
  BEFORE UPDATE ON cash_flow_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cash_flow_categories_updated_at
  BEFORE UPDATE ON cash_flow_categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cash_flow_transactions_updated_at
  BEFORE UPDATE ON cash_flow_transactions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cash_flow_budgets_updated_at
  BEFORE UPDATE ON cash_flow_budgets
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- RLS (Row Level Security) policies
ALTER TABLE cash_flow_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE cash_flow_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE cash_flow_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE cash_flow_budgets ENABLE ROW LEVEL SECURITY;

-- Users can only see their own data
CREATE POLICY "Users can view own profile" ON cash_flow_users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON cash_flow_users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON cash_flow_users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Categories policies
CREATE POLICY "Users can view own categories" ON cash_flow_categories
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own categories" ON cash_flow_categories
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own categories" ON cash_flow_categories
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own categories" ON cash_flow_categories
  FOR DELETE USING (auth.uid() = user_id);

-- Transactions policies
CREATE POLICY "Users can view own transactions" ON cash_flow_transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions" ON cash_flow_transactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own transactions" ON cash_flow_transactions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own transactions" ON cash_flow_transactions
  FOR DELETE USING (auth.uid() = user_id);

-- Budgets policies
CREATE POLICY "Users can view own budgets" ON cash_flow_budgets
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own budgets" ON cash_flow_budgets
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own budgets" ON cash_flow_budgets
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own budgets" ON cash_flow_budgets
  FOR DELETE USING (auth.uid() = user_id);