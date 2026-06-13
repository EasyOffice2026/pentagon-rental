import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';
import KPICard from '../components/shared/KPICard';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line,
} from 'recharts';

const COLORS = ['#00B050', '#FFEB9C', '#FF6600', '#BDD7EE', '#D9D9D9'];

const revenueExpenseData = [
  { month: 'Jan', revenue: 0, expenses: 0 },
  { month: 'Feb', revenue: 0, expenses: 0 },
  { month: 'Mar', revenue: 0, expenses: 0 },
  { month: 'Apr', revenue: 0, expenses: 0 },
  { month: 'May', revenue: 13850, expenses: 10089 },
  { month: 'Jun', revenue: 0, expenses: 0 },
];

const fleetStatusData = [
  { name: 'Available', value: 2 },
  { name: 'Long-term Rented', value: 81 },
  { name: 'Open Trip', value: 10 },
  { name: 'Reserved', value: 0 },
  { name: 'Maintenance', value: 0 },
];

const profitData = [
  { month: 'Jan', profit: 0 },
  { month: 'Feb', profit: 0 },
  { month: 'Mar', profit: 0 },
  { month: 'Apr', profit: 0 },
  { month: 'May', profit: 3761 },
  { month: 'Jun', profit: 0 },
];

export default function Dashboard() {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  return (
    <div>
      <div className="kpi-grid">
        <KPICard label={t('dashboard.totalFleet')} value="93" sub={t('dashboard.registeredVehicles')} />
        <KPICard label={t('dashboard.activeLongTerm')} value="136" sub={t('dashboard.longTermContracts')} color="green" />
        <KPICard label={t('dashboard.openRentals')} value="11" sub={t('dashboard.carsOutNow')} color="orange" />
        <KPICard label={t('dashboard.cashCollected')} value="14,758" sub="KWD — May 2026" color="orange" />
        <KPICard label={t('dashboard.operatingExpenses')} value="10,089" sub="KWD — May 2026" color="red" />
        <KPICard label={t('dashboard.operatingProfit')} value="4,669" sub="KWD — May 2026" color="green" />
        <KPICard label={t('dashboard.revenueRecognized')} value="13,850" sub={lang === 'ar' ? 'د.ك أساس استحقاق' : 'KWD accrual basis'} color="yellow" />
        <KPICard label={t('dashboard.ownerDrawings')} value="4,669" sub={lang === 'ar' ? 'د.ك امتصت الربح' : 'KWD — absorbed profit'} />
      </div>

      <div className="row2">
        <div className="card">
          <div className="card-title">{t('dashboard.monthlyRevVsExp')}</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueExpenseData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#00B050" name={lang === 'ar' ? 'الإيرادات' : 'Revenue'} />
              <Bar dataKey="expenses" fill="#C00000" name={lang === 'ar' ? 'المصروفات' : 'Expenses'} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-title">{t('dashboard.fleetStatusDist')}</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={fleetStatusData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label>
                {fleetStatusData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="row2">
        <div className="card">
          <div className="card-title">{t('dashboard.netProfitTrend')}</div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={profitData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="profit" stroke="#2E75B6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-title">{t('dashboard.alertsTitle')}</div>
          <div className="alert alert-info">
            ℹ️ <strong>136</strong> {lang === 'ar' ? 'عقد نشط طويل الأجل على ٩٣ سيارة' : 'active long-term contracts across 93 cars'}
          </div>
          <div className="alert alert-success">
            ✅ {lang === 'ar' ? 'إجمالي المقبوض ١٤٬٧٥٨ د.ك' : 'Cash collected 14,758 KWD — Bookey 68.7%, KNET 15.9%, Cash 15.1%'}
          </div>
          <div className="alert alert-warning">
            ⚠️ {lang === 'ar' ? 'سحوبات المالك امتصت كامل الربح التشغيلي' : 'Owner drawings 4,669 KWD absorbed entire operating profit'}
          </div>
          <div className="alert alert-info">
            ℹ️ {lang === 'ar' ? '٧٠ عقد جديد بقيمة ٤٬٥٠٦ د.ك' : '70 new contracts signed in May (4,506 KWD value)'}
          </div>
        </div>
      </div>
    </div>
  );
}
