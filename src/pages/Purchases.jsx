import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import StatusBadge from '../components/shared/StatusBadge';
import { formatKWD } from '../utils/formatters';
import { fetchPurchases } from '../utils/dataService';
import { useSupabaseData } from '../utils/useSupabaseData';

const samplePurchases = [
  { id: 'PUR-26-05-01', date: '2026-05-04', type: 'Vehicle Finance', desc: 'Car installment - multiple units', supplier: 'Auto Finance KW', qty: 1, unitPrice: 1400, total: 1400, status: 'Paid' },
  { id: 'PUR-26-05-02', date: '2026-05-10', type: 'Insurance', desc: 'Vehicle insurance - fleet', supplier: 'Gulf Insurance', qty: 1, unitPrice: 1172.5, total: 1172.5, status: 'Paid' },
  { id: 'PUR-26-05-03', date: '2026-05-15', type: 'Tyres', desc: 'Tyre installation - various', supplier: 'Local Vendor', qty: 4, unitPrice: 31.75, total: 127, status: 'Paid' },
  { id: 'PUR-26-05-04', date: '2026-05-20', type: 'Parts', desc: 'Brake pads / battery', supplier: 'Local Vendor', qty: 3, unitPrice: 53, total: 159, status: 'Paid' },
  { id: 'PUR-26-05-05', date: '2026-05-25', type: 'Equipment', desc: 'Office equipment', supplier: 'Supplier', qty: 1, unitPrice: 318, total: 318, status: 'Paid' },
];

export default function Purchases() {
  const { t } = useTranslation();
  const [showForm, setShowForm] = useState(false);

  const { data: purchasesData } = useSupabaseData(fetchPurchases, samplePurchases);

  return (
    <div>
      <div className="section-header">
        <h3>🛒 {t('purchases.title')}</h3>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          + {t('purchases.addPurchase')}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '14px' }}>
          <div className="form-grid cols3">
            <div className="form-group"><label>{t('purchases.purchaseId')}</label><input type="text" placeholder="PUR-26-06-01" /></div>
            <div className="form-group"><label>{t('purchases.date')}</label><input type="date" /></div>
            <div className="form-group"><label>{t('purchases.type')}</label>
              <select><option>Vehicle Finance</option><option>Insurance</option><option>Tyres</option><option>Parts</option><option>Equipment</option></select>
            </div>
            <div className="form-group"><label>{t('purchases.description')}</label><input type="text" /></div>
            <div className="form-group"><label>{t('purchases.supplier')}</label><input type="text" /></div>
            <div className="form-group"><label>{t('purchases.quantity')}</label><input type="number" defaultValue="1" /></div>
            <div className="form-group"><label>{t('purchases.unitPrice')}</label><input type="number" /></div>
            <div className="form-group"><label>{t('purchases.total')}</label><input type="number" readOnly style={{ background: '#f0f4f8' }} /></div>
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
                <th>{t('purchases.purchaseId')}</th>
                <th>{t('purchases.date')}</th>
                <th>{t('purchases.type')}</th>
                <th>{t('purchases.description')}</th>
                <th>{t('purchases.supplier')}</th>
                <th>{t('purchases.quantity')}</th>
                <th>{t('purchases.unitPrice')}</th>
                <th>{t('purchases.total')}</th>
                <th>{t('purchases.status')}</th>
              </tr>
            </thead>
            <tbody>
              {purchasesData.map((d) => (
                <tr key={d.id}>
                  <td><strong>{d.id}</strong></td>
                  <td>{d.date}</td>
                  <td>{d.type}</td>
                  <td>{d.desc}</td>
                  <td>{d.supplier}</td>
                  <td>{d.qty}</td>
                  <td>{formatKWD(d.unitPrice)}</td>
                  <td><strong>{formatKWD(d.total)}</strong></td>
                  <td><StatusBadge status={d.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
