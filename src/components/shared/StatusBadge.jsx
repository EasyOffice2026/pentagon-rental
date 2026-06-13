import { useLanguage } from '../../contexts/LanguageContext';
import { getStatusClass, getStatusLabel } from '../../utils/formatters';

export default function StatusBadge({ status }) {
  const { lang } = useLanguage();
  return (
    <span className={`badge-status ${getStatusClass(status)}`}>
      {getStatusLabel(status, lang)}
    </span>
  );
}
