import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';
import { formatKWD } from '../utils/formatters';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const projectionData = [
  { month: 'May', revenue: 13850, expenses: 10089, profit: 3761 },
  { month: 'Jun', revenue: 14200, expenses: 10200, profit: 4000 },
  { month: 'Jul', revenue: 14800, expenses: 10400, profit: 4400 },
  { month: 'Aug', revenue: 15200, expenses: 10500, profit: 4700 },
  { month: 'Sep', revenue: 15500, expenses: 10600, profit: 4900 },
  { month: 'Oct', revenue: 15800, expenses: 10700, profit: 5100 },
  { month: 'Nov', revenue: 16200, expenses: 10800, profit: 5400 },
  { month: 'Dec', revenue: 16500, expenses: 10900, profit: 5600 },
];

export default function Projections() {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  return (
    <div>
      <div className="section-header">
        <h3>🔮 {t('financials.projections')}</h3>
      </div>

      <div className="card" style={{ marginBottom: '18px' }}>
        <div className="card-title">{lang === 'ar' ? 'التوقعات المالية — ٨ أشهر' : 'Financial Projections — 8 Months'}</div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={projectionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => formatKWD(value)} />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#00B050" strokeWidth={2} name={lang === 'ar' ? 'الإيرادات' : 'Revenue'} />
            <Line type="monotone" dataKey="expenses" stroke="#C00000" strokeWidth={2} name={lang === 'ar' ? 'المصروفات' : 'Expenses'} />
            <Line type="monotone" dataKey="profit" stroke="#2E75B6" strokeWidth={2} name={lang === 'ar' ? 'الربح' : 'Profit'} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <div className="card-title">{lang === 'ar' ? 'جدول التوقعات' : 'Projection Table'}</div>
        <table className="fin-table">
          <thead>
            <tr>
              <th>{lang === 'ar' ? 'الشهر' : 'Month'}</th>
              <th>{lang === 'ar' ? 'الإيرادات' : 'Revenue'}</th>
              <th>{lang === 'ar' ? 'المصروفات' : 'Expenses'}</th>
              <th>{lang === 'ar' ? 'الربح' : 'Profit'}</th>
              <th>{lang === 'ar' ? 'هامش الربح' : 'Margin'}</th>
            </tr>
          </thead>
          <tbody>
            {projectionData.map((row) => (
              <tr key={row.month}>
                <td><strong>{row.month}</strong></td>
                <td style={{ color: 'var(--green)' }}>{formatKWD(row.revenue)}</td>
                <td style={{ color: 'var(--red)' }}>{formatKWD(row.expenses)}</td>
                <td style={{ color: 'var(--dark-blue)', fontWeight: 700 }}>{formatKWD(row.profit)}</td>
                <td>{((row.profit / row.revenue) * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
