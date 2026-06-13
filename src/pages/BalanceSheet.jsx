import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';
import { formatKWD } from '../utils/formatters';

export default function BalanceSheet() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const ar = lang === 'ar';

  return (
    <div>
      <div className="section-header">
        <h3>⚖️ {t('financials.balanceSheet')}</h3>
      </div>
      <div className="row2">
        <div className="card">
          <div className="card-title">{ar ? 'الأصول' : 'ASSETS'}</div>
          <table className="fin-table">
            <thead>
              <tr><th>{ar ? 'البيان' : 'Item'}</th><th>31-May-2026</th><th>{ar ? 'الافتراضي' : 'Opening'}</th></tr>
            </thead>
            <tbody>
              <tr className="section-row"><td colSpan="3">{ar ? 'الأصول المتداولة' : 'CURRENT ASSETS'}</td></tr>
              <tr><td>{ar ? 'النقد والبنوك' : 'Cash & Bank Balances'}</td><td>{formatKWD(49984.4)}</td><td>{formatKWD(50000)}</td></tr>
              <tr><td>{ar ? 'ذمم مدينة' : 'Accounts Receivable'}</td><td style={{ color: 'var(--red)' }}>({formatKWD(18448.95)})</td><td>{formatKWD(0)}</td></tr>
              <tr><td>{ar ? 'مدفوعات مقدمة' : 'Prepaid Expenses'}</td><td>{formatKWD(1500)}</td><td>{formatKWD(1500)}</td></tr>
              <tr className="subtotal"><td>{ar ? 'إجمالي الأصول المتداولة' : 'Total Current Assets'}</td><td>{formatKWD(33035.45)}</td><td>{formatKWD(51500)}</td></tr>
              <tr className="section-row"><td colSpan="3">{ar ? 'الأصول غير المتداولة' : 'NON-CURRENT ASSETS'}</td></tr>
              <tr><td>{ar ? 'السيارات بالتكلفة' : 'Vehicle Fleet (at cost)'}</td><td>{formatKWD(465000)}</td><td>{formatKWD(465000)}</td></tr>
              <tr><td>{ar ? 'ناقص: مجمع الإهلاك' : 'Less: Accumulated Depreciation'}</td><td style={{ color: 'var(--red)' }}>({formatKWD(139500)})</td><td style={{ color: 'var(--red)' }}>({formatKWD(134795)})</td></tr>
              <tr><td>{ar ? 'أجهزة مكتبية' : 'Office Equipment'}</td><td>{formatKWD(5000)}</td><td>{formatKWD(5000)}</td></tr>
              <tr><td>{ar ? 'ناقص: إهلاك أجهزة' : 'Less: Dep. (Equipment)'}</td><td style={{ color: 'var(--red)' }}>({formatKWD(2000)})</td><td style={{ color: 'var(--red)' }}>({formatKWD(2000)})</td></tr>
              <tr className="subtotal"><td>{ar ? 'إجمالي أصول غير متداولة' : 'Total Non-Current Assets'}</td><td>{formatKWD(328500)}</td><td>{formatKWD(333205)}</td></tr>
              <tr className="total-row"><td>{ar ? 'إجمالي الأصول' : 'TOTAL ASSETS'}</td><td>{formatKWD(361535.45)}</td><td>{formatKWD(384705)}</td></tr>
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-title">{ar ? 'الخصوم وحقوق الملكية' : 'LIABILITIES & EQUITY'}</div>
          <table className="fin-table">
            <thead>
              <tr><th>{ar ? 'البيان' : 'Item'}</th><th>31-May-2026</th><th>{ar ? 'الافتراضي' : 'Opening'}</th></tr>
            </thead>
            <tbody>
              <tr className="section-row"><td colSpan="3">{ar ? 'الخصوم المتداولة' : 'CURRENT LIABILITIES'}</td></tr>
              <tr><td>{ar ? 'ذمم دائنة' : 'Accounts Payable'}</td><td>{formatKWD(3500)}</td><td>{formatKWD(3500)}</td></tr>
              <tr><td>{ar ? 'عربون عملاء' : 'Customer Deposits'}</td><td>{formatKWD(2000)}</td><td>{formatKWD(2000)}</td></tr>
              <tr><td>{ar ? 'مصروفات مستحقة' : 'Accrued Expenses'}</td><td>{formatKWD(1200)}</td><td>{formatKWD(1200)}</td></tr>
              <tr className="subtotal"><td>{ar ? 'إجمالي خصوم متداولة' : 'Total Current Liabilities'}</td><td>{formatKWD(6700)}</td><td>{formatKWD(6700)}</td></tr>
              <tr className="section-row"><td colSpan="3">{ar ? 'الخصوم غير المتداولة' : 'NON-CURRENT LIABILITIES'}</td></tr>
              <tr><td>{ar ? 'قروض سيارات' : 'Vehicle Finance / Loans'}</td><td>{formatKWD(80000)}</td><td>{formatKWD(80000)}</td></tr>
              <tr className="subtotal"><td>{ar ? 'إجمالي غير متداولة' : 'Total Non-Current Liabilities'}</td><td>{formatKWD(80000)}</td><td>{formatKWD(80000)}</td></tr>
              <tr className="section-row"><td colSpan="3">{ar ? 'حقوق الملكية' : 'EQUITY'}</td></tr>
              <tr><td>{ar ? 'رأس مال' : "Owner's Capital"}</td><td>{formatKWD(280000)}</td><td>{formatKWD(280000)}</td></tr>
              <tr><td>{ar ? 'أرباح مرحلة' : 'Retained Earnings (PY)'}</td><td>{formatKWD(30000)}</td><td>{formatKWD(30000)}</td></tr>
              <tr><td>{ar ? 'صافي ربح الفترة' : 'Current Period P&L'}</td><td style={{ color: 'var(--red)' }}>({formatKWD(5475.76)})</td><td>{formatKWD(0)}</td></tr>
              <tr><td>{ar ? 'سحوبات المالك' : 'Owner Drawings'}</td><td style={{ color: 'var(--red)' }}>({formatKWD(4669.395)})</td><td>{formatKWD(0)}</td></tr>
              <tr className="subtotal"><td>{ar ? 'إجمالي حقوق الملكية' : 'Total Equity'}</td><td>{formatKWD(274835.45)}</td><td>{formatKWD(298005)}</td></tr>
              <tr className="total-row"><td>{ar ? 'إجمالي الخصوم والملكية' : 'TOTAL LIABILITIES & EQUITY'}</td><td>{formatKWD(361535.45)}</td><td>{formatKWD(384705)}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
