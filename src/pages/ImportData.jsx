import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';
import * as XLSX from 'xlsx';
import { mapExcelToDatabase, getTableName, getExpectedHeaders } from '../utils/excelMapper';
import { bulkInsert, createImportLogEntry } from '../utils/dataService';

const importTypes = [
  { key: 'fleet', en: 'Fleet / Vehicles', ar: 'الأسطول / المركبات', template: '/templates/fleet_template.xlsx' },
  { key: 'contracts', en: 'Contracts', ar: 'العقود', template: '/templates/contracts_template.xlsx' },
  { key: 'income', en: 'Income', ar: 'الإيرادات', template: '/templates/income_template.xlsx' },
  { key: 'expenses', en: 'Expenses', ar: 'المصروفات', template: '/templates/expenses_template.xlsx' },
  { key: 'purchases', en: 'Purchases', ar: 'المشتريات', template: '/templates/purchases_template.xlsx' },
  { key: 'bank', en: 'Bank Transactions', ar: 'معاملات البنك', template: '/templates/bank_template.xlsx' },
];

export default function ImportData() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const [selectedType, setSelectedType] = useState('');
  const [fileName, setFileName] = useState('');
  const [rawRows, setRawRows] = useState(null);
  const [previewData, setPreviewData] = useState(null);
  const [headers, setHeaders] = useState([]);
  const [mappingInfo, setMappingInfo] = useState(null);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState(null);
  const [totalRows, setTotalRows] = useState(0);

  const handleFile = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setResult(null);
    setMappingInfo(null);

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      if (jsonData.length > 0) {
        const hdrs = jsonData[0];
        const rows = jsonData.slice(1).filter((row) => row.some((cell) => cell !== null && cell !== undefined && cell !== ''));
        setHeaders(hdrs);
        setRawRows(rows);
        setTotalRows(rows.length);
        setPreviewData(rows.slice(0, 10));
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

  const handlePreviewMapping = () => {
    if (!selectedType || !rawRows) return;
    const info = mapExcelToDatabase(selectedType, headers, rawRows.slice(0, 5));
    setMappingInfo(info);
  };

  const handleImport = async () => {
    if (!selectedType || !rawRows) return;
    setImporting(true);
    setResult(null);

    try {
      const { mappedRows } = mapExcelToDatabase(selectedType, headers, rawRows);
      const tableName = getTableName(selectedType);
      const { inserted, failed, errors } = await bulkInsert(tableName, mappedRows);

      await createImportLogEntry({
        file_name: fileName,
        import_type: selectedType,
        records_imported: inserted,
        records_failed: failed,
        status: failed === 0 ? 'Completed' : inserted > 0 ? 'Partial' : 'Failed',
        error_details: errors.length > 0 ? errors : null,
      });

      setResult({ success: failed === 0, count: inserted, failed, errors });
    } catch (err) {
      setResult({ success: false, count: 0, failed: totalRows, errors: [{ error: err.message }] });
    }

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
            <select value={selectedType} onChange={(e) => { setSelectedType(e.target.value); setMappingInfo(null); }}>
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
              <p style={{ fontSize: '14px', fontWeight: 700, color: 'var(--green)' }}>📄 {fileName}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                {totalRows > 0 ? `${totalRows} ${lang === 'ar' ? 'صف' : 'rows detected'}` : lang === 'ar' ? 'جاري المعالجة...' : 'Processing...'}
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

      {/* Download Templates */}
      <div className="card" style={{ marginBottom: '18px' }}>
        <div className="card-title">
          📋 {lang === 'ar' ? 'تحميل قوالب Excel' : 'Download Excel Templates'}
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 400 }}>
            {lang === 'ar' ? 'قوالب جاهزة مع بيانات نموذجية' : 'Ready-to-use templates with sample data'}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px' }}>
          {importTypes.map((type) => (
            <a
              key={type.key}
              href={type.template}
              download
              style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '12px 16px', borderRadius: '8px',
                border: '1px solid var(--border)', textDecoration: 'none',
                color: 'var(--text-dark)', background: 'var(--bg-light)',
                transition: 'all 0.2s', cursor: 'pointer',
              }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.background = '#eef4ff'; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg-light)'; }}
            >
              <span style={{ fontSize: '24px' }}>📥</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '13px' }}>{lang === 'ar' ? type.ar : type.en}</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>.xlsx</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Expected Headers Reference */}
      {selectedType && (
        <div className="card" style={{ marginBottom: '18px' }}>
          <div className="card-title">
            {lang === 'ar' ? 'أعمدة Excel المتوقعة' : 'Expected Excel Columns'}
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 400 }}>
              {lang === 'ar' ? 'يدعم الأعمدة بالإنجليزية أو العربية' : 'Supports EN or AR column headers'}
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {getExpectedHeaders(selectedType).map(({ header, dbCol }) => (
              <span key={dbCol} className="badge" style={{ fontSize: '10px' }}>{header} → {dbCol}</span>
            ))}
          </div>
        </div>
      )}

      {/* Preview Table */}
      {previewData && (
        <div className="card" style={{ marginBottom: '18px' }}>
          <div className="card-title">
            {t('import.preview')} ({lang === 'ar' ? `${totalRows} صف إجمالي، عرض أول ١٠` : `${totalRows} total rows, showing first 10`})
          </div>
          <div className="tbl-wrap">
            <table>
              <thead>
                <tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {previewData.map((row, i) => (
                  <tr key={i}>{headers.map((_, j) => <td key={j}>{row[j] ?? ''}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="form-actions">
            {!mappingInfo && (
              <button className="btn btn-outline" onClick={handlePreviewMapping} disabled={!selectedType}>
                {lang === 'ar' ? 'معاينة التعيين' : 'Preview Mapping'}
              </button>
            )}
            <button
              className="btn btn-success"
              onClick={handleImport}
              disabled={!selectedType || importing}
            >
              {importing
                ? (lang === 'ar' ? `جاري الاستيراد... (${totalRows} صف)` : `Importing... (${totalRows} rows)`)
                : `${t('import.importBtn')} (${totalRows} ${lang === 'ar' ? 'صف' : 'rows'})`}
            </button>
          </div>
        </div>
      )}

      {/* Column Mapping Preview */}
      {mappingInfo && (
        <div className="card" style={{ marginBottom: '18px' }}>
          <div className="card-title">{lang === 'ar' ? 'تعيين الأعمدة' : 'Column Mapping'}</div>
          <table>
            <thead>
              <tr>
                <th>{lang === 'ar' ? 'عمود Excel' : 'Excel Column'}</th>
                <th>{lang === 'ar' ? 'عمود قاعدة البيانات' : 'Database Column'}</th>
                <th>{lang === 'ar' ? 'الحالة' : 'Status'}</th>
              </tr>
            </thead>
            <tbody>
              {headers.map((h, i) => {
                const dbCol = mappingInfo.headerMapping[h];
                return (
                  <tr key={i}>
                    <td><strong>{h}</strong></td>
                    <td>{dbCol || '—'}</td>
                    <td>
                      {dbCol
                        ? <span className="badge-status s-active">{lang === 'ar' ? 'معين' : 'Mapped'}</span>
                        : <span className="badge-status s-pending">{lang === 'ar' ? 'متجاهل' : 'Skipped'}</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {mappingInfo.unmappedHeaders.length > 0 && (
            <div className="alert alert-warning" style={{ marginTop: '10px' }}>
              ⚠️ {lang === 'ar' ? 'أعمدة غير معينة:' : 'Unmapped columns:'} {mappingInfo.unmappedHeaders.join(', ')}
            </div>
          )}
        </div>
      )}

      {/* Import Result */}
      {result && (
        <div className={`alert ${result.success ? 'alert-success' : result.count > 0 ? 'alert-warning' : 'alert-danger'}`}>
          {result.success
            ? `✅ ${t('import.success')} — ${result.count} ${lang === 'ar' ? 'سجل مستورد' : 'records imported'}`
            : result.count > 0
              ? `⚠️ ${lang === 'ar' ? 'استيراد جزئي' : 'Partial import'} — ${result.count} ${lang === 'ar' ? 'نجح' : 'succeeded'}, ${result.failed} ${lang === 'ar' ? 'فشل' : 'failed'}`
              : `❌ ${t('import.failed')} — ${result.errors?.[0]?.error || 'Unknown error'}`
          }
        </div>
      )}
    </div>
  );
}
