import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';
import KPICard from '../components/shared/KPICard';
import StatusBadge from '../components/shared/StatusBadge';
import { formatKWD } from '../utils/formatters';
import { fetchVehicles, createVehicle } from '../utils/dataService';
import { useSupabaseData } from '../utils/useSupabaseData';

// Sample data (will be replaced by Supabase queries)
const sampleFleet = [
  { id: 'CAR-001', make: 'Toyota Yaris', year: 2022, cat: 'Economy', plate: '90/12345', status: 'Rented Out', color: 'White', revenue: 450, maint: 30, net: 420 },
  { id: 'CAR-002', make: 'Hyundai Accent', year: 2023, cat: 'Economy', plate: '90/12346', status: 'Rented Out', color: 'Silver', revenue: 380, maint: 0, net: 380 },
  { id: 'CAR-003', make: 'Toyota Camry', year: 2024, cat: 'Standard', plate: '80/54321', status: 'Available', color: 'Black', revenue: 0, maint: 0, net: 0 },
  { id: 'CAR-004', make: 'Land Rover Defender', year: 2023, cat: 'Premium', plate: '80/19883', status: 'Rented Out', color: 'Green', revenue: 894, maint: 125, net: 769 },
  { id: 'CAR-005', make: 'Kia Picanto', year: 2022, cat: 'Economy', plate: '90/7659', status: 'Rented Out', color: 'Red', revenue: 320, maint: 15, net: 305 },
];

export default function Fleet() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});

  const { data: fleetData, isLive, reload } = useSupabaseData(fetchVehicles, sampleFleet);

  const statusCounts = fleetData.reduce((acc, car) => {
    acc[car.status] = (acc[car.status] || 0) + 1;
    return acc;
  }, {});

  const handleSave = async () => {
    try {
      await createVehicle(formData);
      setShowForm(false);
      setFormData({});
      reload();
    } catch (err) {
      alert(err.message);
    }
  };

  const filtered = fleetData.filter((car) => {
    const matchSearch = ((car.id || car.car_id || '') + (car.make || '') + (car.plate || car.plate_no || '')).toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || car.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <div className="section-header">
        <h3>🚗 {t('fleet.title')}</h3>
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
            <option value="Available">{t('fleet.available')}</option>
            <option value="Rented Out">{t('fleet.rentedOut')}</option>
            <option value="Under Maintenance">{t('fleet.underMaintenance')}</option>
            <option value="Reserved">{t('fleet.reserved')}</option>
            <option value="Out of Service">{t('fleet.outOfService')}</option>
          </select>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            + {t('fleet.addCar')}
          </button>
        </div>
      </div>

      {isLive && <div className="alert alert-success" style={{ marginBottom: '14px' }}>🟢 {lang === 'ar' ? 'متصل بقاعدة البيانات' : 'Connected to Supabase — live data'}</div>}

      <div className="kpi-grid" style={{ marginBottom: '14px' }}>
        <KPICard label={t('fleet.available')} value={String(statusCounts['Available'] || 0)} color="green" />
        <KPICard label={t('fleet.longTermRented')} value={String(statusCounts['Rented Out'] || 0)} color="yellow" />
        <KPICard label={t('fleet.openTrip')} value={String(statusCounts['Reserved'] || 0)} color="orange" />
        <KPICard label={t('dashboard.totalFleet')} value={String(fleetData.length)} />
        <KPICard label={t('fleet.underMaintenance')} value={String(statusCounts['Under Maintenance'] || 0)} color="red" />
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '14px' }}>
          <div className="card-title">{t('fleet.addNewVehicle')}</div>
          <div className="form-grid cols3">
            <div className="form-group"><label>{t('fleet.carId')}</label><input type="text" placeholder="CAR-094" /></div>
            <div className="form-group"><label>{t('fleet.make')}</label><input type="text" /></div>
            <div className="form-group"><label>{t('fleet.model')}</label><input type="text" /></div>
            <div className="form-group"><label>{t('fleet.year')}</label><input type="number" placeholder="2024" /></div>
            <div className="form-group"><label>{t('fleet.category')}</label>
              <select><option>Economy</option><option>Standard</option><option>Premium</option><option>SUV</option><option>Van</option></select>
            </div>
            <div className="form-group"><label>{t('fleet.plateNo')}</label><input type="text" /></div>
            <div className="form-group"><label>{t('fleet.color')}</label><input type="text" /></div>
            <div className="form-group"><label>{t('fleet.fuelType')}</label>
              <select><option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option></select>
            </div>
            <div className="form-group"><label>{t('fleet.purchasePrice')}</label><input type="number" /></div>
            <div className="form-group"><label>{t('fleet.purchaseDate')}</label><input type="date" /></div>
            <div className="form-group"><label>{t('fleet.insuranceExpiry')}</label><input type="date" /></div>
            <div className="form-group"><label>{t('fleet.status')}</label>
              <select><option>Available</option><option>Reserved</option></select>
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-success" onClick={handleSave}>{t('fleet.saveVehicle')}</button>
            <button className="btn btn-outline" onClick={() => setShowForm(false)}>{t('common.cancel')}</button>
          </div>
        </div>
      )}

      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('fleet.carId')}</th>
                <th>{t('fleet.make')}</th>
                <th>{t('fleet.year')}</th>
                <th>{t('fleet.category')}</th>
                <th>{t('fleet.plateNo')}</th>
                <th>{t('fleet.status')}</th>
                <th>{t('fleet.color')}</th>
                <th>{t('fleet.revenue')}</th>
                <th>{t('fleet.maintenance')}</th>
                <th>{t('fleet.net')}</th>
                <th>{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((car) => (
                <tr key={car.id}>
                  <td><strong>{car.car_id || car.id}</strong></td>
                  <td>{car.make}{car.model ? ` ${car.model}` : ''}</td>
                  <td>{car.year}</td>
                  <td>{car.category || car.cat}</td>
                  <td>{car.plate_no || car.plate}</td>
                  <td><StatusBadge status={car.status} /></td>
                  <td>{car.color}</td>
                  <td style={{ color: 'var(--green)', fontWeight: 600 }}>{formatKWD(car.revenue || 0)}</td>
                  <td style={{ color: 'var(--red)' }}>{formatKWD(car.maint || car.maintenance || 0)}</td>
                  <td style={{ color: 'var(--dark-blue)', fontWeight: 700 }}>{formatKWD(car.net || (car.revenue || 0) - (car.maint || car.maintenance || 0))}</td>
                  <td><button className="btn btn-outline btn-sm">{t('common.edit')}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
