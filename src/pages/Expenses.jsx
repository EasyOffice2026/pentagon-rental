import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';
import StatusBadge from '../components/shared/StatusBadge';
import { formatKWD } from '../utils/formatters';
import { fetchExpenses } from '../utils/dataService';
import { useSupabaseData } from '../utils/useSupabaseData';

const sampleExpenses = [
  { id: '19800', date: '2026/05/01', cat: 'Rent', cat_ar: 'إيجار مكتب', office: 'العارضية', amount: 900, vendor: 'إيجار مكتب العارضية عن شهر مايو' },
  { id: '19801', date: '2026/05/02', cat: 'Maintenance', cat_ar: 'صيانة', office: 'العارضية', amount: 45, vendor: 'تبديل زيت سيارة يارس' },
  { id: '19802', date: '2026/05/03', cat: 'Fuel', cat_ar: 'بنزين', office: 'العارضية', amount: 12, vendor: 'تعبئة بنزين سيارة كامري' },
  { id: '19803', date: '2026/05/05', cat: 'Marketing', cat_ar: 'دعاية وإعلان', office: 'العارضية', amount: 200, vendor: 'إعلان انستغرام' },
  { id: '19804', date: '2026/05/07', cat: 'Staff Salaries', cat_ar: 'رواتب موظفين', office: 'العارضية', amount: 300, vendor: 'راتب أسامة البيومي' },
];

export default function Expenses() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const [showForm, setShowForm] = useState(false);

  const { data: expensesData } = useSupabaseData(fetchExpenses, sampleExpenses);

  return (
    <div>
      <div className="section-header">
        <h3>📤 {t('expenses.title')}</h3>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          + {t('expenses.addExpense')}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '14px' }}>
          <div className="form-grid cols3">
            <div className="form-group"><label>{t('expenses.txId')}</label><input type="text" placeholder="EXP-0001" /></div>
            <div className="form-group"><label>{t('expenses.date')}</label><input type="date" /></div>
            <div className="form-group"><label>{t('expenses.amount')}</label><input type="number" /></div>
            <div className="form-group"><label>{t('expenses.category')}</label>
              <select>
                <option>Rent</option><option>Staff Salaries</option><option>Maintenance</option>
                <option>Fuel</option><option>Marketing</option><option>Insurance</option>
                <option>Bank Charges</option><option>Utilities</option><option>Other</option>
              </select>
            </div>
            <div className="form-group"><label>{t('expenses.office')}</label><input type="text" defaultValue="العارضية" /></div>
            <div className="form-group"><label>{t('expenses.vendor')}</label><input type="text" /></div>
          </div>
          <div className="form-actions">
            <button className="btn btn-success">{t('common.save')}</button>
            <button className="btn btn-outline" onClick={() => setShowForm(false)}>{t('common.cancel')}</button>
          </div>
        </div>
      )}

      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('expenses.txId')}</th>
                <th>{t('expenses.date')}</th>
                <th>{t('expenses.category')}</th>
                <th>{t('expenses.office')}</th>
                <th>{t('expenses.amount')}</th>
                <th>{t('expenses.vendor')}</th>
                <th>{t('expenses.reconciled')}</th>
              </tr>
            </thead>
            <tbody>
              {expensesData.map((d) => (
                <tr key={d.id || d.tx_id}>
                  <td>{d.id}</td>
                  <td>{d.date}</td>
                  <td>{lang === 'ar' ? d.cat_ar : d.cat}</td>
                  <td>{d.office}</td>
                  <td style={{ color: 'var(--red)', fontWeight: 700 }}>{formatKWD(d.amount)}</td>
                  <td title={d.vendor}>{d.vendor.substring(0, 40)}</td>
                  <td><StatusBadge status="Yes" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
