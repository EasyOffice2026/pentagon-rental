/**
 * Excel → Database column mappings for each import type.
 * Maps common Excel header names (EN + AR) to database column names.
 */

const COLUMN_MAPS = {
  fleet: {
    'Car ID': 'car_id',
    'رقم السيارة': 'car_id',
    'Make': 'make',
    'الماركة': 'make',
    'Model': 'model',
    'الموديل': 'model',
    'Make / Model': '_make_model',
    'Year': 'year',
    'السنة': 'year',
    'Category': 'category',
    'الفئة': 'category',
    'Plate': 'plate_no',
    'Plate No': 'plate_no',
    'رقم اللوحة': 'plate_no',
    'Color': 'color',
    'اللون': 'color',
    'Fuel': 'fuel_type',
    'Fuel Type': 'fuel_type',
    'نوع الوقود': 'fuel_type',
    'Status': 'status',
    'الحالة': 'status',
    'Purchase Price': 'purchase_price',
    'Price': 'purchase_price',
    'سعر الشراء': 'purchase_price',
    'Purchase Date': 'purchase_date',
    'تاريخ الشراء': 'purchase_date',
    'Insurance Expiry': 'insurance_expiry',
    'انتهاء التأمين': 'insurance_expiry',
    'Revenue': 'revenue',
    'الإيراد': 'revenue',
    'Maintenance': 'maintenance',
    'الصيانة': 'maintenance',
  },
  contracts: {
    'Contract No': 'contract_no',
    'رقم العقد': 'contract_no',
    'Customer': 'customer_name',
    'Customer Name': 'customer_name',
    'اسم العميل': 'customer_name',
    'Car': 'car_reference',
    'السيارة': 'car_reference',
    'Start': 'start_date',
    'Start Date': 'start_date',
    'تاريخ البدء': 'start_date',
    'End': 'end_date',
    'End Date': 'end_date',
    'تاريخ الانتهاء': 'end_date',
    'Days': '_days',
    'الأيام': '_days',
    'Rate': 'daily_rate',
    'Daily Rate': 'daily_rate',
    'Rate ($)': 'daily_rate',
    'السعر': 'daily_rate',
    'Total': 'total_amount',
    'Total ($)': 'total_amount',
    'الإجمالي': 'total_amount',
    'Received': 'amount_received',
    'المستلم': 'amount_received',
    'Outstanding': 'amount_outstanding',
    'المتبقي': 'amount_outstanding',
    'Payment': 'payment_type',
    'الدفع': 'payment_type',
    'Status': 'status',
    'الحالة': 'status',
    'Discount': 'discount',
    'الخصم': 'discount',
    'Deposit': 'deposit',
    'التأمين': 'deposit',
  },
  income: {
    'TX ID': 'tx_id',
    'رقم المعاملة': 'tx_id',
    'Date': 'date',
    'التاريخ': 'date',
    'Month': 'month',
    'الشهر': 'month',
    'Employee': 'employee',
    'الموظف': 'employee',
    'Office': 'office',
    'المكتب': 'office',
    'Contract': 'contract_no',
    'العقد': 'contract_no',
    'Car': 'car_reference',
    'السيارة': 'car_reference',
    'Customer': 'customer_name',
    'العميل': 'customer_name',
    'Amount': 'amount',
    'Amount ($)': 'amount',
    'المبلغ': 'amount',
    'Type': 'type',
    'النوع': 'type',
    'Payment': 'payment_method',
    'Payment Method': 'payment_method',
    'طريقة الدفع': 'payment_method',
    'Reconciled': 'reconciled',
    'مطابق': 'reconciled',
  },
  expenses: {
    'TX ID': 'tx_id',
    'رقم المعاملة': 'tx_id',
    'Date': 'date',
    'التاريخ': 'date',
    'Category': 'category',
    'التصنيف': 'category',
    'Category AR': 'category_ar',
    'التصنيف عربي': 'category_ar',
    'Office': 'office',
    'المكتب': 'office',
    'Car': 'car_reference',
    'السيارة': 'car_reference',
    'Amount': 'amount',
    'Amount ($)': 'amount',
    'المبلغ': 'amount',
    'Vendor': 'vendor',
    'Description': 'vendor',
    'المورد': 'vendor',
    'الوصف': 'vendor',
    'Payment': 'payment_method',
    'طريقة الدفع': 'payment_method',
    'Reconciled': 'reconciled',
    'مطابق': 'reconciled',
  },
  purchases: {
    'Purchase ID': 'purchase_id',
    'رقم المشتريات': 'purchase_id',
    'Date': 'date',
    'التاريخ': 'date',
    'Type': 'type',
    'النوع': 'type',
    'Description': 'description',
    'الوصف': 'description',
    'Supplier': 'supplier',
    'المورد': 'supplier',
    'Qty': 'quantity',
    'Quantity': 'quantity',
    'الكمية': 'quantity',
    'Unit Price': 'unit_price',
    'سعر الوحدة': 'unit_price',
    'Total': 'total',
    'الإجمالي': 'total',
    'Status': 'status',
    'الحالة': 'status',
  },
  bank: {
    'Date': 'date',
    'التاريخ': 'date',
    'Description': 'description',
    'البيان': 'description',
    'Reference': 'reference',
    'المرجع': 'reference',
    'Debit': 'debit',
    'مدين': 'debit',
    'Credit': 'credit',
    'دائن': 'credit',
    'Balance': 'balance',
    'الرصيد': 'balance',
    'Matched': 'matched',
    'مطابق': 'matched',
    'Bank': 'bank_name',
    'البنك': 'bank_name',
    'Period': 'period',
    'الفترة': 'period',
  },
};

/**
 * Maps raw Excel rows (array of objects with original headers) to database-ready rows.
 */
export function mapExcelToDatabase(importType, headers, rawRows) {
  const columnMap = COLUMN_MAPS[importType];
  if (!columnMap) throw new Error(`Unknown import type: ${importType}`);

  // Build header → db column mapping
  const headerMapping = {};
  headers.forEach((header) => {
    const trimmed = header?.toString().trim();
    if (columnMap[trimmed]) {
      headerMapping[header] = columnMap[trimmed];
    }
  });

  const mappedRows = [];
  const unmappedHeaders = headers.filter((h) => !headerMapping[h]);

  rawRows.forEach((row) => {
    const dbRow = {};
    headers.forEach((header, idx) => {
      const dbCol = headerMapping[header];
      if (dbCol && !dbCol.startsWith('_')) {
        let value = row[idx];

        // Type conversions
        if (['amount', 'total_amount', 'daily_rate', 'purchase_price', 'unit_price',
             'total', 'debit', 'credit', 'balance', 'quantity', 'discount', 'deposit',
             'amount_received', 'amount_outstanding'].includes(dbCol)) {
          value = parseFloat(value) || 0;
        }
        if (['year'].includes(dbCol)) {
          value = parseInt(value) || null;
        }
        if (['reconciled', 'matched'].includes(dbCol)) {
          value = value === 'Yes' || value === 'Y' || value === true || value === 'مطابق';
        }
        if (['date', 'start_date', 'end_date', 'purchase_date', 'insurance_expiry'].includes(dbCol)) {
          value = parseExcelDate(value);
        }

        dbRow[dbCol] = value;
      }
    });

    // Handle combined Make/Model field
    const makeModelIdx = headers.findIndex((h) => headerMapping[h] === '_make_model');
    if (makeModelIdx >= 0 && row[makeModelIdx]) {
      const parts = row[makeModelIdx].toString().split(/\s+/);
      dbRow.make = parts[0] || '';
      dbRow.model = parts.slice(1).join(' ') || '';
    }

    if (Object.keys(dbRow).length > 0) {
      mappedRows.push(dbRow);
    }
  });

  return { mappedRows, unmappedHeaders, headerMapping };
}

/**
 * Parse various Excel date formats into ISO date string.
 */
function parseExcelDate(value) {
  if (!value) return null;

  // Excel serial date number
  if (typeof value === 'number') {
    const date = new Date((value - 25569) * 86400000);
    return date.toISOString().split('T')[0];
  }

  // String date formats
  const str = value.toString().trim();

  // YYYY/MM/DD or YYYY-MM-DD
  const isoMatch = str.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/);
  if (isoMatch) return `${isoMatch[1]}-${isoMatch[2].padStart(2, '0')}-${isoMatch[3].padStart(2, '0')}`;

  // DD/MM/YYYY
  const dmy = str.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (dmy) return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;

  // MM/DD/YYYY
  const mdy = str.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (mdy) return `${mdy[3]}-${mdy[1].padStart(2, '0')}-${mdy[2].padStart(2, '0')}`;

  // Try native Date parse
  const parsed = new Date(str);
  if (!isNaN(parsed.getTime())) return parsed.toISOString().split('T')[0];

  return str;
}

export function getExpectedHeaders(importType) {
  const columnMap = COLUMN_MAPS[importType];
  if (!columnMap) return [];
  const seen = new Set();
  return Object.entries(columnMap)
    .filter(([, dbCol]) => !dbCol.startsWith('_'))
    .filter(([, dbCol]) => {
      if (seen.has(dbCol)) return false;
      seen.add(dbCol);
      return true;
    })
    .map(([header, dbCol]) => ({ header, dbCol }));
}

export function getTableName(importType) {
  const map = {
    fleet: 'vehicles',
    contracts: 'contracts',
    income: 'income',
    expenses: 'expenses',
    purchases: 'purchases',
    bank: 'bank_transactions',
  };
  return map[importType] || importType;
}
