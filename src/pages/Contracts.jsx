import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import StatusBadge from '../components/shared/StatusBadge';
import { formatKWD } from '../utils/formatters';
import { fetchContracts } from '../utils/dataService';
import { useSupabaseData } from '../utils/useSupabaseData';

const sampleContracts = [
  { no: '8151', name: 'عبدالله محمد العازمي', car: '90/12345', start: '2026/05/28', end: '2026/06/28', days: 30, rate: 17, total: 510, payment: 'شهري', status: 'Active' },
  { no: '8155', name: 'فهد سعود الرشيدي', car: '80/54321', start: '2026/05/29', end: '2026/06/29', days: 30, rate: 20, total: 600, payment: 'شهري', status: 'Active' },
  { no: '8159', name: 'سعود حمود المطيري', car: '90/11229', start: '2026/05/31', end: '2026/06/02', days: 2, rate: 30, total: 60, payment: 'يوم', status: 'Completed' },
  { no: '8160', name: 'عبدالعزيز عباس داود', car: '90/7659', start: '2026/05/31', end: '2026/06/10', days: 10, rate: 17, total: 34, payment: 'يوم', status: 'Active' },
];

export default function Contracts() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showForm, setShowForm] = useState(false);

  const { data: contractsData } = useSupabaseData(fetchContracts, sampleContracts);

  const filtered = contractsData.filter((c) => {
    const matchSearch = ((c.no || c.contract_no || '') + (c.name || c.customer_name || '')).toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <div className="section-header">
        <h3>📋 {t('contracts.title')}</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            placeholder={`${t('common.search')}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: '7px 12px', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '12px', width: '180px' }}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: '7px 12px', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '12px' }}
          >
            <option value="">{t('common.all')}</option>
            <option value="Active">{t('contracts.active')}</option>
            <option value="Completed">{t('contracts.completed')}</option>
            <option value="Cancelled">{t('contracts.cancelled')}</option>
          </select>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            + {t('contracts.newContract')}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '14px' }}>
          <div className="card-title">{t('contracts.newContract')}</div>
          <div className="form-grid cols3">
            <div className="form-group"><label>{t('contracts.contractNo')}</label><input type="text" placeholder="CTR-2026-0001" /></div>
            <div className="form-group"><label>{t('contracts.customer')}</label><input type="text" /></div>
            <div className="form-group"><label>{t('contracts.phone')}</label><input type="text" /></div>
            <div className="form-group"><label>{t('contracts.idPassport')}</label><input type="text" /></div>
            <div className="form-group"><label>{t('fleet.carId')}</label><input type="text" placeholder="CAR-001" /></div>
            <div className="form-group"><label>{t('contracts.dailyRate')}</label><input type="number" placeholder="20" /></div>
            <div className="form-group"><label>{t('contracts.startDate')}</label><input type="date" /></div>
            <div className="form-group"><label>{t('contracts.endDate')}</label><input type="date" /></div>
            <div className="form-group"><label>{t('contracts.days')}</label><input type="number" readOnly style={{ background: '#f0f4f8' }} /></div>
            <div className="form-group"><label>{t('contracts.discount')}</label><input type="number" defaultValue="0" /></div>
            <div className="form-group"><label>{t('contracts.total')}</label><input type="number" readOnly style={{ background: '#f0f4f8', fontWeight: 700 }} /></div>
            <div className="form-group"><label>{t('contracts.deposit')}</label><input type="number" defaultValue="50" /></div>
            <div className="form-group"><label>{t('contracts.payment')}</label>
              <select><option>Cash</option><option>KNET</option><option>Bank Transfer</option><option>Bookey</option></select>
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-success">{t('contracts.saveContract')}</button>
            <button className="btn btn-outline" onClick={() => setShowForm(false)}>{t('common.cancel')}</button>
          </div>
        </div>
      )}

      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('contracts.contractNo')}</th>
                <th>{t('contracts.customer')}</th>
                <th>{t('contracts.car')}</th>
                <th>{t('contracts.startDate')}</th>
                <th>{t('contracts.endDate')}</th>
                <th>{t('contracts.days')}</th>
                <th>{t('contracts.dailyRate')}</th>
                <th>{t('contracts.total')}</th>
                <th>{t('contracts.payment')}</th>
                <th>{t('contracts.status')}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.no || c.contract_no}>
                  <td><strong>{c.contract_no || c.no}</strong></td>
                  <td>{c.customer_name || c.name}</td>
                  <td>{c.car_reference || c.car}</td>
                  <td>{c.start_date || c.start}</td>
                  <td>{c.end_date || c.end}</td>
                  <td>{c.duration_days || c.days}</td>
                  <td>{formatKWD(c.daily_rate || c.rate)}</td>
                  <td><strong>{formatKWD(c.total_amount || c.total)}</strong></td>
                  <td>{c.payment_type || c.payment}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td><button className="btn btn-outline btn-sm">{t('common.view')}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
