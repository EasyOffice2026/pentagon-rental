-- ══════════════════════════════════════════════════════════════════════════════
-- Pentagon Rental Car — Database Schema
-- بنتاغون لتأجير السيارات — مخطط قاعدة البيانات
-- ══════════════════════════════════════════════════════════════════════════════

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ──────────────────────────────────────────────────────────────────────────────
-- VEHICLES (Fleet Register)
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE vehicles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id TEXT UNIQUE NOT NULL,              -- e.g. CAR-001
  make TEXT NOT NULL,                        -- e.g. Toyota
  model TEXT NOT NULL,                       -- e.g. Yaris
  year INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'Economy',  -- Economy, Standard, Premium, SUV, Van
  plate_no TEXT NOT NULL,                    -- e.g. 90/12345
  color TEXT,
  fuel_type TEXT DEFAULT 'Petrol',           -- Petrol, Diesel, Hybrid, Electric
  purchase_price DECIMAL(12,3) DEFAULT 0,   -- KWD
  purchase_date DATE,
  insurance_expiry DATE,
  status TEXT NOT NULL DEFAULT 'Available',  -- Available, Rented Out, Under Maintenance, Reserved, Out of Service
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────────────────────────
-- CUSTOMERS
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  name_ar TEXT,
  phone TEXT,
  civil_id TEXT,                             -- Kuwaiti Civil ID or Passport
  email TEXT,
  address TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────────────────────────
-- CONTRACTS (Rental Contracts)
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE contracts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  contract_no TEXT UNIQUE NOT NULL,          -- e.g. CTR-2026-0001
  customer_id UUID REFERENCES customers(id),
  customer_name TEXT NOT NULL,               -- Denormalized for quick display
  vehicle_id UUID REFERENCES vehicles(id),
  car_reference TEXT,                        -- Plate or car_id for display
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  duration_days INTEGER GENERATED ALWAYS AS (end_date - start_date) STORED,
  daily_rate DECIMAL(12,3) NOT NULL,         -- KWD per day
  subtotal DECIMAL(12,3),
  discount DECIMAL(12,3) DEFAULT 0,
  total_amount DECIMAL(12,3) NOT NULL,
  deposit DECIMAL(12,3) DEFAULT 0,
  amount_received DECIMAL(12,3) DEFAULT 0,
  amount_outstanding DECIMAL(12,3) DEFAULT 0,
  payment_type TEXT DEFAULT 'Cash',          -- Cash, KNET, Bank Transfer, Bookey
  contract_type TEXT DEFAULT 'Daily',        -- Daily, Weekly, Monthly, Long-term
  status TEXT NOT NULL DEFAULT 'Active',     -- Active, Completed, Cancelled
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────────────────────────
-- INCOME TRANSACTIONS
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE income (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tx_id TEXT UNIQUE NOT NULL,                -- e.g. INC-17163
  date DATE NOT NULL,
  month TEXT,                                -- e.g. May
  employee TEXT,                             -- Collecting employee
  office TEXT,                               -- Office/branch
  contract_no TEXT,                          -- Related contract
  car_reference TEXT,                        -- Related vehicle
  customer_name TEXT,
  amount DECIMAL(12,3) NOT NULL,             -- KWD
  type TEXT DEFAULT 'Rental Income',         -- Rental Income, Late Fee, Damage Charge, Other
  payment_method TEXT DEFAULT 'Cash',        -- Cash, KNET, Bank Transfer, Bookey
  reconciled BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────────────────────────
-- EXPENSES
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE expenses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tx_id TEXT UNIQUE NOT NULL,                -- e.g. EXP-19800
  date DATE NOT NULL,
  category TEXT NOT NULL,                    -- Staff Salaries, Maintenance, Fuel, Marketing, etc.
  category_ar TEXT,                          -- Arabic category name
  office TEXT,
  car_reference TEXT,                        -- Related vehicle or GENERAL
  amount DECIMAL(12,3) NOT NULL,             -- KWD
  vendor TEXT,                               -- Vendor/Description
  payment_method TEXT DEFAULT 'Cash',
  reconciled BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────────────────────────
-- PURCHASES (Asset Purchases)
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE purchases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  purchase_id TEXT UNIQUE NOT NULL,          -- e.g. PUR-26-05-01
  date DATE NOT NULL,
  type TEXT NOT NULL,                        -- Vehicle Finance, Insurance, Tyres, Parts, Equipment
  description TEXT,
  supplier TEXT,
  quantity DECIMAL(10,2) DEFAULT 1,
  unit_price DECIMAL(12,3) DEFAULT 0,
  total DECIMAL(12,3) NOT NULL,
  status TEXT DEFAULT 'Paid',                -- Paid, Pending, Partial
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────────────────────────
-- BANK TRANSACTIONS (for Reconciliation)
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE bank_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date DATE,
  description TEXT,
  reference TEXT,
  debit DECIMAL(12,3) DEFAULT 0,
  credit DECIMAL(12,3) DEFAULT 0,
  balance DECIMAL(12,3) DEFAULT 0,
  matched BOOLEAN DEFAULT FALSE,
  matched_tx_id TEXT,                        -- Reference to income/expense tx
  bank_name TEXT DEFAULT 'NBK',
  period TEXT,                               -- e.g. May 2026
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────────────────────────
-- OWNER EQUITY & DRAWINGS
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE owner_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date DATE NOT NULL,
  type TEXT NOT NULL,                        -- Capital, Drawing, Dividend
  amount DECIMAL(12,3) NOT NULL,
  description TEXT,
  payment_method TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────────────────────────
-- EXCEL IMPORT LOG
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE import_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  file_name TEXT NOT NULL,
  import_type TEXT NOT NULL,                 -- fleet, contracts, income, expenses, purchases, bank
  records_imported INTEGER DEFAULT 0,
  records_failed INTEGER DEFAULT 0,
  status TEXT DEFAULT 'Completed',           -- Completed, Partial, Failed
  error_details JSONB,
  imported_by TEXT,
  imported_at TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────────────────────────
-- INDEXES
-- ──────────────────────────────────────────────────────────────────────────────
CREATE INDEX idx_vehicles_status ON vehicles(status);
CREATE INDEX idx_contracts_status ON contracts(status);
CREATE INDEX idx_contracts_dates ON contracts(start_date, end_date);
CREATE INDEX idx_income_date ON income(date);
CREATE INDEX idx_income_month ON income(month);
CREATE INDEX idx_expenses_date ON expenses(date);
CREATE INDEX idx_expenses_category ON expenses(category);
CREATE INDEX idx_bank_transactions_date ON bank_transactions(date);
CREATE INDEX idx_bank_transactions_period ON bank_transactions(period);

-- ──────────────────────────────────────────────────────────────────────────────
-- UPDATED_AT TRIGGER
-- ──────────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_vehicles_updated_at
  BEFORE UPDATE ON vehicles FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_customers_updated_at
  BEFORE UPDATE ON customers FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_contracts_updated_at
  BEFORE UPDATE ON contracts FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ──────────────────────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY (Basic)
-- ──────────────────────────────────────────────────────────────────────────────
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE income ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE bank_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE owner_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE import_log ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users full access (adjust per role later)
CREATE POLICY "Authenticated users can manage vehicles"
  ON vehicles FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage customers"
  ON customers FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage contracts"
  ON contracts FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage income"
  ON income FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage expenses"
  ON expenses FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage purchases"
  ON purchases FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage bank_transactions"
  ON bank_transactions FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage owner_transactions"
  ON owner_transactions FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage import_log"
  ON import_log FOR ALL USING (auth.role() = 'authenticated');
