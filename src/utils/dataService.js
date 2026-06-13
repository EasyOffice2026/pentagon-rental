import { supabase } from './supabase';

// ══════════════════════════════════════════════════════════════════════════════
// VEHICLES
// ══════════════════════════════════════════════════════════════════════════════
export async function fetchVehicles() {
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .order('car_id');
  if (error) throw error;
  return data;
}

export async function createVehicle(vehicle) {
  const { data, error } = await supabase
    .from('vehicles')
    .insert(vehicle)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateVehicle(id, updates) {
  const { data, error } = await supabase
    .from('vehicles')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteVehicle(id) {
  const { error } = await supabase.from('vehicles').delete().eq('id', id);
  if (error) throw error;
}

// ══════════════════════════════════════════════════════════════════════════════
// CUSTOMERS
// ══════════════════════════════════════════════════════════════════════════════
export async function fetchCustomers() {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .order('name');
  if (error) throw error;
  return data;
}

export async function createCustomer(customer) {
  const { data, error } = await supabase
    .from('customers')
    .insert(customer)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// CONTRACTS
// ══════════════════════════════════════════════════════════════════════════════
export async function fetchContracts() {
  const { data, error } = await supabase
    .from('contracts')
    .select('*')
    .order('contract_no', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createContract(contract) {
  const { data, error } = await supabase
    .from('contracts')
    .insert(contract)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateContract(id, updates) {
  const { data, error } = await supabase
    .from('contracts')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// INCOME
// ══════════════════════════════════════════════════════════════════════════════
export async function fetchIncome(filters = {}) {
  let query = supabase.from('income').select('*').order('date', { ascending: false });
  if (filters.month) query = query.eq('month', filters.month);
  if (filters.payment_method) query = query.eq('payment_method', filters.payment_method);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function createIncome(income) {
  const { data, error } = await supabase
    .from('income')
    .insert(income)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// EXPENSES
// ══════════════════════════════════════════════════════════════════════════════
export async function fetchExpenses(filters = {}) {
  let query = supabase.from('expenses').select('*').order('date', { ascending: false });
  if (filters.category) query = query.eq('category', filters.category);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function createExpense(expense) {
  const { data, error } = await supabase
    .from('expenses')
    .insert(expense)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// PURCHASES
// ══════════════════════════════════════════════════════════════════════════════
export async function fetchPurchases() {
  const { data, error } = await supabase
    .from('purchases')
    .select('*')
    .order('date', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createPurchase(purchase) {
  const { data, error } = await supabase
    .from('purchases')
    .insert(purchase)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// BANK TRANSACTIONS
// ══════════════════════════════════════════════════════════════════════════════
export async function fetchBankTransactions(period) {
  let query = supabase.from('bank_transactions').select('*').order('date');
  if (period) query = query.eq('period', period);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function createBankTransaction(tx) {
  const { data, error } = await supabase
    .from('bank_transactions')
    .insert(tx)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// OWNER TRANSACTIONS
// ══════════════════════════════════════════════════════════════════════════════
export async function fetchOwnerTransactions() {
  const { data, error } = await supabase
    .from('owner_transactions')
    .select('*')
    .order('date', { ascending: false });
  if (error) throw error;
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// IMPORT LOG
// ══════════════════════════════════════════════════════════════════════════════
export async function fetchImportLog() {
  const { data, error } = await supabase
    .from('import_log')
    .select('*')
    .order('imported_at', { ascending: false })
    .limit(50);
  if (error) throw error;
  return data;
}

export async function createImportLogEntry(entry) {
  const { data, error } = await supabase
    .from('import_log')
    .insert(entry)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// BULK INSERT (for Excel imports)
// ══════════════════════════════════════════════════════════════════════════════
export async function bulkInsert(tableName, rows) {
  const batchSize = 100;
  let inserted = 0;
  let failed = 0;
  const errors = [];

  for (let i = 0; i < rows.length; i += batchSize) {
    const batch = rows.slice(i, i + batchSize);
    const { error } = await supabase.from(tableName).insert(batch);
    if (error) {
      failed += batch.length;
      errors.push({ batch: Math.floor(i / batchSize) + 1, error: error.message });
    } else {
      inserted += batch.length;
    }
  }

  return { inserted, failed, errors };
}

// ══════════════════════════════════════════════════════════════════════════════
// DASHBOARD AGGREGATIONS
// ══════════════════════════════════════════════════════════════════════════════
export async function fetchDashboardStats() {
  const [vehicles, contracts, income, expenses] = await Promise.all([
    supabase.from('vehicles').select('status', { count: 'exact' }),
    supabase.from('contracts').select('status, total_amount'),
    supabase.from('income').select('amount, payment_method, date'),
    supabase.from('expenses').select('amount, category, date'),
  ]);

  return {
    vehicles: vehicles.data || [],
    contracts: contracts.data || [],
    income: income.data || [],
    expenses: expenses.data || [],
  };
}
