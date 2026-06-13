import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';
import { formatKWD, formatKWDSigned } from '../utils/formatters';

const plData = [
  { label: { en: 'REVENUE', ar: 'الإيرادات' }, type: 'section' },
  { label: { en: 'Rental Revenue (Recognized)', ar: 'إيرادات تأجير' }, value: 13849.75 },
  { label: { en: 'TOTAL REVENUE', ar: 'إجمالي الإيرادات' }, type: 'subtotal', value: 13849.75 },
  { label: { en: '', ar: '' }, type: 'spacer' },
  { label: { en: 'DIRECT OPERATING COSTS', ar: 'تكاليف التشغيل المباشرة' }, type: 'section' },
  { label: { en: 'Vehicle Maintenance & Repairs', ar: 'صيانة وإصلاح' }, value: 1670.4 },
  { label: { en: 'Fuel', ar: 'الوقود' }, value: 59 },
  { label: { en: 'Vehicle Insurance', ar: 'تأمين السيارات' }, value: 1172.5 },
  { label: { en: 'Vehicle Finance Instalments', ar: 'أقساط السيارات' }, value: 1400 },
  { label: { en: 'Commissions & Tips', ar: 'عمولات' }, value: 95 },
  { label: { en: 'Customer Refunds', ar: 'رد عقود' }, value: 721.225 },
  { label: { en: 'Total Direct Costs', ar: 'إجمالي تكاليف مباشرة' }, type: 'subtotal', value: 5118.125 },
  { label: { en: 'GROSS PROFIT', ar: 'مجمل الربح' }, type: 'subtotal', value: 8731.625 },
  { label: { en: '', ar: '' }, type: 'spacer' },
  { label: { en: 'OPERATING EXPENSES', ar: 'المصروفات التشغيلية' }, type: 'section' },
  { label: { en: 'Rent', ar: 'إيجار' }, value: 2410 },
  { label: { en: 'Staff Salaries', ar: 'رواتب' }, value: 1350 },
  { label: { en: 'Advertising', ar: 'دعاية' }, value: 946.5 },
  { label: { en: 'Bookey MDR Fees', ar: 'عمولة بوكي' }, value: 15.6 },
  { label: { en: 'Office Equipment', ar: 'أجهزة' }, value: 318 },
  { label: { en: 'Legal Fees', ar: 'أتعاب' }, value: 70 },
  { label: { en: 'Utilities', ar: 'برق وبريد' }, value: 38.5 },
  { label: { en: 'Hospitality', ar: 'ضيافة' }, value: 51.63 },
  { label: { en: 'Stationery', ar: 'قرطاسية' }, value: 0.5 },
  { label: { en: 'Staff Loans', ar: 'سلف' }, value: 220 },
  { label: { en: 'Bank Charges', ar: 'عمولات بنكية' }, value: 42 },
  { label: { en: 'Other Operating', ar: 'أخرى' }, value: 369.9 },
  { label: { en: 'Total Operating Expenses', ar: 'إجمالي تشغيلية' }, type: 'subtotal', value: 4832.63 },
  { label: { en: 'EBITDA', ar: 'إيبيتدا' }, type: 'subtotal', value: 3898.995 },
  { label: { en: '', ar: '' }, type: 'spacer' },
  { label: { en: 'NON-CASH ITEMS', ar: 'بنود غير نقدية' }, type: 'section' },
  { label: { en: 'Depreciation (Vehicles)', ar: 'إهلاك السيارات' }, value: 4705.36 },
  { label: { en: 'NET PROFIT BEFORE DRAWINGS', ar: 'صافي الربح قبل السحوبات' }, type: 'subtotal', value: -806.365 },
  { label: { en: '', ar: '' }, type: 'spacer' },
  { label: { en: 'OWNER DRAWINGS (Below the Line)', ar: 'سحوبات المالك' }, type: 'section' },
  { label: { en: 'Owner Drawings', ar: 'سحوبات' }, value: 4669.395 },
  { label: { en: 'NET INCOME TO EQUITY', ar: 'صافي للملكية' }, type: 'total', value: -5475.76 },
  { label: { en: '', ar: '' }, type: 'spacer' },
  { label: { en: 'Operating Cash Profit', ar: 'الربح النقدي التشغيلي' }, type: 'subtotal', value: 4669.395 },
];

export default function ProfitLoss() {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  return (
    <div>
      <div className="section-header">
        <h3>📈 {t('financials.pl')}</h3>
      </div>
      <div className="card">
        <div className="card-title">May 2026 — {lang === 'ar' ? 'مايو ٢٠٢٦' : 'Pentagon Rental Car'}</div>
        <table className="fin-table">
          <thead>
            <tr>
              <th>{lang === 'ar' ? 'البيان' : 'Item'}</th>
              <th>May 2026</th>
            </tr>
          </thead>
          <tbody>
            {plData.map((row, i) => {
              const lbl = lang === 'ar' ? row.label.ar : row.label.en;
              if (row.type === 'spacer') return <tr key={i}><td colSpan="2" style={{ height: '7px' }}></td></tr>;
              if (row.type === 'section') return <tr key={i} className="section-row"><td colSpan="2">{lbl}</td></tr>;
              const cls = row.type === 'subtotal' ? 'subtotal' : row.type === 'total' ? 'total-row' : '';
              return (
                <tr key={i} className={cls}>
                  <td>{lbl}</td>
                  <td style={row.value < 0 ? { color: 'var(--red)' } : {}}>
                    {formatKWDSigned(row.value)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
