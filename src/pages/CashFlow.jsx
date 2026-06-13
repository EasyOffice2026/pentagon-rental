import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';
import { formatKWD, formatKWDSigned } from '../utils/formatters';

const cashFlowData = [
  { label: { en: 'OPERATING ACTIVITIES', ar: 'الأنشطة التشغيلية' }, type: 'section' },
  { label: { en: 'Cash collected from customers', ar: 'نقد محصل من العملاء' }, value: 14758 },
  { label: { en: 'Cash paid for operating expenses', ar: 'نقد مدفوع لمصروفات تشغيلية' }, value: -4832.63 },
  { label: { en: 'Cash paid for direct costs', ar: 'نقد مدفوع لتكاليف مباشرة' }, value: -412.775 },
  { label: { en: 'Net Cash from Operations', ar: 'صافي النقد من التشغيل' }, type: 'subtotal', value: 9512.595 },
  { label: { en: '', ar: '' }, type: 'spacer' },
  { label: { en: 'INVESTING ACTIVITIES', ar: 'الأنشطة الاستثمارية' }, type: 'section' },
  { label: { en: 'Vehicle finance payments', ar: 'أقساط سيارات' }, value: -1400 },
  { label: { en: 'Insurance payments', ar: 'مدفوعات تأمين' }, value: -1172.5 },
  { label: { en: 'Equipment purchases', ar: 'شراء أجهزة' }, value: -318 },
  { label: { en: 'Net Cash from Investing', ar: 'صافي النقد من الاستثمار' }, type: 'subtotal', value: -2890.5 },
  { label: { en: '', ar: '' }, type: 'spacer' },
  { label: { en: 'FINANCING ACTIVITIES', ar: 'الأنشطة التمويلية' }, type: 'section' },
  { label: { en: 'Owner drawings', ar: 'سحوبات المالك' }, value: -4669.395 },
  { label: { en: 'Customer refunds', ar: 'رد عقود' }, value: -721.225 },
  { label: { en: 'Net Cash from Financing', ar: 'صافي النقد من التمويل' }, type: 'subtotal', value: -5390.62 },
  { label: { en: '', ar: '' }, type: 'spacer' },
  { label: { en: 'NET CHANGE IN CASH', ar: 'صافي التغير في النقد' }, type: 'total', value: 1231.475 },
  { label: { en: 'Opening Cash Balance', ar: 'رصيد النقد أول الفترة' }, value: 50000 },
  { label: { en: 'Closing Cash Balance', ar: 'رصيد النقد آخر الفترة' }, type: 'total', value: 49984.4 },
];

export default function CashFlow() {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  return (
    <div>
      <div className="section-header">
        <h3>💧 {t('financials.cashFlow')}</h3>
      </div>
      <div className="card">
        <div className="card-title">May 2026</div>
        <table className="fin-table">
          <thead>
            <tr>
              <th>{lang === 'ar' ? 'البيان' : 'Item'}</th>
              <th>Amount (KWD)</th>
            </tr>
          </thead>
          <tbody>
            {cashFlowData.map((row, i) => {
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
