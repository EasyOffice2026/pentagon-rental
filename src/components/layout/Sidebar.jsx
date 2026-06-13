import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../contexts/LanguageContext';

const navItems = [
  { path: '/', icon: '📊', key: 'dashboard' },
  { path: '/fleet', icon: '🚗', key: 'fleet' },
  { path: '/contracts', icon: '📋', key: 'contracts' },
  { path: '/income', icon: '💰', key: 'income' },
  { path: '/expenses', icon: '📤', key: 'expenses' },
  { path: '/purchases', icon: '🛒', key: 'purchases' },
  { path: '/bank', icon: '🏦', key: 'bank' },
  { path: '/pl', icon: '📈', key: 'pl' },
  { path: '/balance', icon: '⚖️', key: 'balance' },
  { path: '/cashflow', icon: '💧', key: 'cashflow' },
  { path: '/projections', icon: '🔮', key: 'projections' },
  { path: '/import', icon: '📥', key: 'import' },
];

export default function Sidebar() {
  const { t } = useTranslation();
  const { lang, toggleLang } = useLanguage();

  return (
    <aside className="sidebar">
      <div className="logo">
        <h1>
          ⬟ Pentagon Rental Car
          <br />
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)' }}>
            بنتاغون لتأجير السيارات
          </span>
        </h1>
        <p>{t('app.subtitle')}</p>
      </div>

      <button className="lang-btn" onClick={toggleLang}>
        <span className="lang-flag">{lang === 'en' ? '🇸🇦' : '🇬🇧'}</span>
        <span>{lang === 'en' ? 'عربي' : 'English'}</span>
      </button>

      <nav>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <span className="icon">{item.icon}</span>
            <span>{t(`nav.${item.key}`)}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">{t('app.copyright')}</div>
    </aside>
  );
}
