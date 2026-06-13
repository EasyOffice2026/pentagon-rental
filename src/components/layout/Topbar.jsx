import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

const pageTitleMap = {
  '/': { en: 'Dashboard', ar: 'لوحة التحكم' },
  '/fleet': { en: 'Fleet Register', ar: 'سجل الأسطول' },
  '/contracts': { en: 'Rental Contracts', ar: 'عقود الإيجار' },
  '/income': { en: 'Income Register', ar: 'سجل الإيرادات' },
  '/expenses': { en: 'Expenses Register', ar: 'سجل المصروفات' },
  '/purchases': { en: 'Asset Purchases', ar: 'المشتريات والأصول' },
  '/bank': { en: 'Bank Reconciliation', ar: 'تسوية البنك' },
  '/pl': { en: 'Profit & Loss', ar: 'قائمة الدخل' },
  '/balance': { en: 'Balance Sheet', ar: 'الميزانية العمومية' },
  '/cashflow': { en: 'Cash Flow Statement', ar: 'قائمة التدفقات النقدية' },
  '/projections': { en: 'Projections & Forecasting', ar: 'التوقعات والتنبؤ' },
  '/import': { en: 'Import Data', ar: 'استيراد البيانات' },
};

export default function Topbar() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const location = useLocation();
  const pageInfo = pageTitleMap[location.pathname] || pageTitleMap['/'];

  return (
    <div className="topbar">
      <div>
        <h2>{lang === 'ar' ? pageInfo.ar : pageInfo.en}</h2>
        {lang === 'en' && (
          <div style={{ fontSize: '10px', color: 'var(--mid-blue)', fontStyle: 'italic' }}>
            {pageInfo.ar}
          </div>
        )}
      </div>
      <div className="meta">
        <span>📅 {lang === 'ar' ? 'يونيو ٢٠٢٦' : 'June 2026'}</span>
        <span className="badge">🟢 {t('dashboard.systemOnline')}</span>
      </div>
    </div>
  );
}
