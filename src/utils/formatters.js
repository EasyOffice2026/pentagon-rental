export function formatKWD(n) {
  if (n === null || n === undefined) return '0 KWD';
  const abs = Math.abs(n);
  const formatted = abs.toLocaleString('en-US', {
    minimumFractionDigits: n % 1 !== 0 ? 3 : 0,
    maximumFractionDigits: 3,
  });
  return `${formatted} KWD`;
}

export function formatKWDSigned(n) {
  if (n < 0) return `(${formatKWD(-n)})`;
  return formatKWD(n);
}

export function getStatusClass(status) {
  const map = {
    'Available': 's-available',
    'Rented Out': 's-rented',
    'Under Maintenance': 's-maintenance',
    'Reserved': 's-reserved',
    'Out of Service': 's-outofservice',
    'Active': 's-active',
    'Completed': 's-completed',
    'Cancelled': 's-cancelled',
    'Paid': 's-paid',
    'Pending': 's-pending',
    'Yes': 's-paid',
    'No': 's-pending',
  };
  return map[status] || '';
}

export function getStatusLabel(status, lang) {
  const labels = {
    en: {
      Available: 'Available',
      'Rented Out': 'Rented',
      'Under Maintenance': 'Maintenance',
      Reserved: 'Reserved',
      'Out of Service': 'Out of Service',
      Active: 'Active',
      Completed: 'Completed',
      Cancelled: 'Cancelled',
      Paid: 'Paid',
      Pending: 'Pending',
    },
    ar: {
      Available: 'متاحة',
      'Rented Out': 'مؤجرة',
      'Under Maintenance': 'صيانة',
      Reserved: 'محجوزة',
      'Out of Service': 'خارج الخدمة',
      Active: 'نشط',
      Completed: 'مكتمل',
      Cancelled: 'ملغي',
      Paid: 'مدفوع',
      Pending: 'معلق',
    },
  };
  return labels[lang]?.[status] || status;
}
