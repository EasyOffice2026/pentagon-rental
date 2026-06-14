import { useTranslation } from 'react-i18next';
import StatusBadge from '../components/shared/StatusBadge';
import { formatKWD } from '../utils/formatters';
import { fetchBankTransactions } from '../utils/dataService';
import { useSupabaseData } from '../utils/useSupabaseData';

const sampleBank = [
  { id: 'Office Receipts', date: 'Bank Transfer', desc: '81 transactions', debit: 10182.9, credit: 10182.9, balance: 50000, matched: 'Y' },
  { id: 'Office Receipts', date: 'KNET', desc: '37 transactions', debit: 2345.25, credit: 0, balance: 47654.75, matched: 'Y' },
  { id: 'Office Receipts', date: 'Cash', desc: '30 transactions', debit: 2230, credit: 0, balance: 45424.75, matched: 'Y' },
  { id: 'Bookey Gateway', date: 'AP-Debit', desc: '17 transactions', debit: 3070, credit: 3070, balance: 45424.75, matched: 'Y' },
  { id: 'Bookey Gateway', date: 'KNET', desc: '61 transactions', debit: 7062.9, credit: 7062.9, balance: 45424.75, matched: 'Y' },
];

export default function BankRecon() {
  const { t } = useTranslation();

  const { data: bankData } = useSupabaseData(fetchBankTransactions, sampleBank);

  return (
    <div>
      <div className="section-header">
        <h3>🏦 {t('bank.title')}</h3>
      </div>

      <div className="card" style={{ marginBottom: '14px' }}>
        <div className="card-title">{t('bank.subtitle')}</div>
        <div className="kpi-grid">
          <div className="kpi-card green">
            <div className="kpi-label">Opening Balance</div>
            <div className="kpi-value">50,000</div>
            <div className="kpi-sub">KWD — NBK</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Total Receipts</div>
            <div className="kpi-value">14,758</div>
            <div className="kpi-sub">KWD — May 2026</div>
          </div>
          <div className="kpi-card red">
            <div className="kpi-label">Total Payments</div>
            <div className="kpi-value">10,089</div>
            <div className="kpi-sub">KWD — May 2026</div>
          </div>
          <div className="kpi-card yellow">
            <div className="kpi-label">Closing Balance</div>
            <div className="kpi-value">45,409</div>
            <div className="kpi-sub">KWD — Adjusted</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Cash Receipts Reconciliation</div>
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Source</th>
                <th>Method</th>
                <th>{t('bank.description')}</th>
                <th>{t('bank.debit')}</th>
                <th>{t('bank.credit')}</th>
                <th>{t('bank.balance')}</th>
                <th>{t('bank.matched')}</th>
              </tr>
            </thead>
            <tbody>
              {bankData.map((d, i) => (
                <tr key={i}>
                  <td>{d.id}</td>
                  <td>{d.date}</td>
                  <td>{d.desc}</td>
                  <td style={{ color: 'var(--red)' }}>{d.debit > 0 ? formatKWD(d.debit) : '-'}</td>
                  <td style={{ color: 'var(--green)' }}>{d.credit > 0 ? formatKWD(d.credit) : '-'}</td>
                  <td>{formatKWD(d.balance)}</td>
                  <td><StatusBadge status={d.matched === 'Y' ? 'Yes' : 'No'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
