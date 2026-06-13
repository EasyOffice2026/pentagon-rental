import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';
import * as XLSX from 'xlsx';

const importTypes = [
  { key: 'fleet', en: 'Fleet / Vehicles', ar: 'الأسطول / المركبات' },
  { key: 'contracts', en: 'Contracts', ar: 'العقود' },
  { key: 'income', en: 'Income', ar: 'الإيرادات' },
  { key: 'expenses', en: 'Expenses', ar: 'المصروفات' },
  { key: 'purchases', en: 'Purchases', ar: 'المشتريات' },
  { key: 'bank', en: 'Bank Transactions', ar: 'معاملات البنك' },
];

export default function ImportData() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const [selectedType, setSelectedType] = useState('');
  const [fileName, setFileName] = useState('');
  const [previewData, setPreviewData] = useState(null);
  const [headers, setHeaders] = useState([]);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState(null);

  const handleFile = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setResult(null);

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      if (jsonData.length > 0) {
        setHeaders(jsonData[0]);
        setPreviewData(jsonData.slice(1, 11)); // Preview first 10 rows
      }
    };
    reader.readAsArrayBuffer(file);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const fakeEvent = { target: { files: [file] } };
      handleFile(fakeEvent);
    }
  }, [handleFile]);

  const handleImport = async () => {
    if (!selectedType || !previewData) return;
    setImporting(true);
    // Simulate import (will connect to Supabase in production)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setResult({ success: true, count: previewData.length });
    setImporting(false);
  };

  return (
    <div>
      <div className="section-header">
        <h3>📥 {t('import.title')}</h3>
      </div>

      <div className="card" style={{ marginBottom: '18px' }}>
        <div className="card-title">{t('import.subtitle')}</div>

        <div className="form-grid" style={{ marginBottom: '18px' }}>
          <div className="form-group">
            <label>{t('import.selectType')}</label>
            <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
              <option value="">{lang === 'ar' ? '-- اختر --' : '-- Select --'}</option>
              {importTypes.map((type) => (
                <option key={type.key} value={type.key}>{lang === 'ar' ? type.ar : type.en}</option>
              ))}
            </select>
          </div>
        </div>

        <div
          className={`import-zone ${fileName ? 'active' : ''}`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input').click()}
        >
          <input id="file-input" type="file" accept=".xlsx,.xls" style={{ display: 'none' }} onChange={handleFile} />
          {fileName ? (
            <div>
              <p style={{ fontSize: '14px', fontWeight: 700, color: 'var(--green)' }}>✅ {fileName}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                {previewData ? `${previewData.length} rows detected` : 'Processing...'}
              </p>
            </div>
          ) : (
            <div>
              <p style={{ fontSize: '32px', marginBottom: '8px' }}>📄</p>
              <p style={{ fontSize: '13px', fontWeight: 600 }}>{t('import.dragDrop')}</p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>{t('import.supportedFormats')}</p>
            </div>
          )}
        </div>
      </div>

      {previewData && (
        <div className="card" style={{ marginBottom: '18px' }}>
          <div className="card-title">{t('import.preview')} ({previewData.length} rows)</div>
          <div className="tbl-wrap">
            <table>
              <thead>
                <tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {previewData.map((row, i) => (
                  <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="form-actions">
            <button
              className="btn btn-success"
              onClick={handleImport}
              disabled={!selectedType || importing}
            >
              {importing ? (lang === 'ar' ? 'جاري الاستيراد...' : 'Importing...') : t('import.importBtn')}
            </button>
          </div>
        </div>
      )}

      {result && (
        <div className={`alert ${result.success ? 'alert-success' : 'alert-danger'}`}>
          {result.success
            ? `✅ ${t('import.success')} — ${result.count} records imported`
            : `❌ ${t('import.failed')}`
          }
        </div>
      )}
    </div>
  );
}
