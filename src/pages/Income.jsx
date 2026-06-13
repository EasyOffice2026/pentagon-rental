import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import StatusBadge from '../components/shared/StatusBadge';
import { formatKWD } from '../utils/formatters';
import { fetchIncome } from '../utils/dataService';
import { useSupabaseData } from '../utils/useSupabaseData';

const sampleIncome = [
  { id: '17163', date: '2026/05/01', employee: 'Osama', contract: '7588', amount: 50, customer: 'سعود عبدالهادي بخيت', payment: 'Bank Transfer' },
  { id: '17162', date: '2026/05/01', employee: 'Osama', contract: '7647', amount: 80, customer: 'حمود فايز حمود الفضلي', payment: 'Cash' },
  { id: '17164', date: '2026/05/01', employee: 'Osama', contract: '8092', amount: 60, customer: 'على حسين سلمي المطيري', payment: 'KNET' },
  { id: '17169', date: '2026/05/02', employee: 'Ahmed', contract: '8039', amount: 30, customer: 'فهيد ربيع مسلوب الرشيدى', payment: 'KNET' },
  { id: '17170', date: '2026/05/02', employee: 'Osama', contract: '8095', amount: 25, customer: 'موسي سماح معيتق الرشيدي', payment: 'KNET' },
];

export default function Income() {
  const { t } = useTranslation();
  const [showForm, setShowForm] = useState(false);

  const { data: incomeData } = useSupabaseData(fetchIncome, sampleIncome);

  return (
    <div>
      <div className="section-header">
        <h3>💰 {t('income.title')}</h3>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          + {t('income.addIncome')}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '14px' }}>
          <div className="form-grid cols3">
            <div className="form-group"><label>{t('income.txId')}</label><input type="text" placeholder="INC-0001" /></div>
            <div className="form-group"><label>{t('income.date')}</label><input type="date" /></div>
            <div className="form-group"><label>{t('income.amount')}</label><input type="number" /></div>
            <div className="form-group"><label>{t('income.type')}</label>
              <select><option>{t('income.rentalIncome')}</option><option>{t('income.lateFee')}</option><option>{t('income.damageCharge')}</option></select>
            </div>
            <div className="form-group"><label>{t('fleet.carId')}</label><input type="text" /></div>
            <div className="form-group"><label>{t('income.paymentMethod')}</label>
              <select><option>Cash</option><option>KNET</option><option>Bank Transfer</option><option>Bookey</option></select>
            </div>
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
                <th>{t('income.txId')}</th>
                <th>{t('income.date')}</th>
                <th>{t('income.employee')}</th>
                <th>{t('income.contract')}</th>
                <th>{t('income.amount')}</th>
                <th>{t('income.customerName')}</th>
                <th>{t('income.paymentMethod')}</th>
                <th>{t('income.reconciled')}</th>
              </tr>
            </thead>
            <tbody>
              {incomeData.map((d) => (
                <tr key={d.id || d.tx_id}>
                  <td>{d.tx_id || d.id}</td>
                  <td>{d.date}</td>
                  <td>{d.employee || '-'}</td>
                  <td>{d.contract_no || d.contract || '-'}</td>
                  <td style={{ color: 'var(--green)', fontWeight: 700 }}>{formatKWD(d.amount)}</td>
                  <td title={d.customer_name || d.customer || ''}>{(d.customer_name || d.customer || '').substring(0, 30)}</td>
                  <td>{d.payment_method || d.payment}</td>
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
