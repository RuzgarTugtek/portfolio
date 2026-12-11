import React, { useState, useEffect } from 'react';
import {
  Play,
  Plus,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Search,
  Globe,
  Filter,
  FileSpreadsheet,
  Workflow,
  Pause,
  Settings,
} from 'lucide-react';
import { AutomationTask, ExecutionLog, Lang } from '../types/portfolio';
import { INITIAL_SAMPLE_CSV, INITIAL_TASKS } from '../data/demosData';
import { AutomationInventory } from './AutomationInventory';
import './automation.css';
import {
  deduplicateRows,
  extractUniqueDomains,
  filterRowsByRule,
  parseCsvText,
  serializeToCsv,
} from '../utils/csvEngine';

interface AutomationDemoProps {
  lang: Lang;
}

const TASKS_KEY = 'ruzgar_demo_auto_tasks_v1';
const LOGS_KEY = 'ruzgar_demo_auto_logs_v1';

export const AutomationDemo: React.FC<AutomationDemoProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'csv' | 'domains' | 'tasks' | 'shopify' | 'api'>('inventory');

  const [inventoryRevision, setInventoryRevision] = useState(0);

  // Tasks & Logs
  const [tasks, setTasks] = useState<AutomationTask[]>(INITIAL_TASKS);
  const [logs, setLogs] = useState<ExecutionLog[]>([
    {
      id: 'log-1',
      timestamp: '14:20:08',
      taskName: 'Müşteri CSV Tekrar Temizleme',
      status: 'SUCCESS',
      durationMs: 42,
      summary: '8 satır tarandı, 2 tekrar eden kayıt kaldırıldı.',
    },
  ]);
  const [taskSearch, setTaskSearch] = useState('');
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskType, setNewTaskType] = useState<AutomationTask['type']>('csv-dedupe');

  // CSV Workbench State
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [csvRows, setCsvRows] = useState<Record<string, string>[]>([]);
  const [dedupeCol, setDedupeCol] = useState<string>('email');
  const [filterCol, setFilterCol] = useState<string>('siparis_tutari');
  const [filterOp, setFilterOp] = useState<'contains' | 'equals' | 'gt' | 'lt'>('gt');
  const [filterVal, setFilterVal] = useState<string>('');
  const [csvStatusMsg, setCsvStatusMsg] = useState<string>('');

  // Domain Extractor State
  const [rawUrlText, setRawUrlText] = useState<string>(
    `https://www.ornekfirma.com/iletisim
http://ornekfirma.com/hakkimizda
https://shop.teknoloji.io/urunler
https://www.butikmagaza.com
https://butikmagaza.com/kampanya
www.lojistik.com.tr/teklif`
  );
  const [extractedDomains, setExtractedDomains] = useState<string[]>([]);

  // Shopify -> SMS Interactive Simulation
  const [simCustomer, setSimCustomer] = useState('Mert Karahan');
  const [simOrderAmount, setSimOrderAmount] = useState('1.850 TL');
  const [simStep, setSimStep] = useState<number>(0);

  // API Settings Mock State
  const [webhookUrl, setWebhookUrl] = useState('https://api.ornek-isletme.local/webhooks/orders');
  const [retryCount, setRetryCount] = useState('3');
  const [savedSettingsNote, setSavedSettingsNote] = useState('');

  useEffect(() => {
    const parsed = parseCsvText(INITIAL_SAMPLE_CSV);
    setCsvHeaders(parsed.headers);
    setCsvRows(parsed.rows);
    setExtractedDomains(extractUniqueDomains(rawUrlText));

    try {
      const savedTasks = localStorage.getItem(TASKS_KEY);
      const savedLogs = localStorage.getItem(LOGS_KEY);
      if (savedTasks) setTasks(JSON.parse(savedTasks));
      if (savedLogs) setLogs(JSON.parse(savedLogs));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try { localStorage.setItem(LOGS_KEY, JSON.stringify(logs)); } catch { /* Storage may be disabled. */ }
  }, [logs]);

  const appendLog = (taskName: string, status: ExecutionLog['status'], summary: string, durationMs = 28) => {
    const entry: ExecutionLog = {
      id: crypto.randomUUID(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      taskName,
      status,
      durationMs,
      summary,
    };
    setLogs(previous => [entry, ...previous].slice(0, 25));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const parsed = parseCsvText(text);
      if (parsed.headers.length === 0) {
        const message = lang === 'tr' ? 'Geçerli CSV başlığı bulunamadı.' : 'No valid CSV headers found.';
        setCsvStatusMsg(message);
        appendLog(`CSV Import: ${file.name}`, 'ERROR', message);
        return;
      }
      setCsvHeaders(parsed.headers);
      setCsvRows(parsed.rows);
      setDedupeCol(parsed.headers[0]);
      setFilterCol(parsed.headers[0]);
      setFilterVal('');
      const msg =
        lang === 'tr'
          ? `"${file.name}" yüklendi (${parsed.rows.length} satır, ${parsed.headers.length} sütun).`
          : `Loaded "${file.name}" (${parsed.rows.length} rows, ${parsed.headers.length} columns).`;
      setCsvStatusMsg(msg);
      appendLog(`CSV Import: ${file.name}`, 'SUCCESS', msg, 35);
    };
    reader.onerror = () => {
      const message = lang === 'tr' ? 'Dosya okunamadı.' : 'The file could not be read.';
      setCsvStatusMsg(message);
      appendLog(`CSV Import: ${file.name}`, 'ERROR', message);
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleRunDedupe = () => {
    const t0 = performance.now();
    const { uniqueRows, removedCount } = deduplicateRows(csvRows, dedupeCol);
    const ms = Math.max(1, Math.round(performance.now() - t0));
    setCsvRows(uniqueRows);
    const msg =
      lang === 'tr'
        ? `"${dedupeCol}" sütununa göre ${removedCount} tekrarlayan satır temizlendi. Kalan: ${uniqueRows.length}.`
        : `Removed ${removedCount} duplicate rows by "${dedupeCol}". Remaining: ${uniqueRows.length}.`;
    setCsvStatusMsg(msg);
    appendLog('CSV Deduplication', 'SUCCESS', msg, ms);
  };

  const displayedCsvRows = filterVal.trim()
    ? filterRowsByRule(csvRows, filterCol, filterOp, filterVal)
    : csvRows;

  const handleDownloadCsv = () => {
    const csvOut = serializeToCsv(csvHeaders, displayedCsvRows);
    const blob = new Blob([csvOut], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flowforge-export-${displayedCsvRows.length}-rows.csv`;
    a.click();
    URL.revokeObjectURL(url);
    appendLog(
      'CSV Export',
      'SUCCESS',
      lang === 'tr'
        ? `${displayedCsvRows.length} satır CSV dosyası olarak indirildi.`
        : `Exported ${displayedCsvRows.length} rows to CSV.`,
      14
    );
  };

  const handleCellEdit = (rowIndex: number, header: string, newValue: string) => {
    const targetRow = displayedCsvRows[rowIndex];
    if (!targetRow) return;
    setCsvRows((prev) =>
      prev.map((r) => (r === targetRow ? { ...r, [header]: newValue } : r))
    );
  };

  const handleExtractDomains = () => {
    const t0 = performance.now();
    const domains = extractUniqueDomains(rawUrlText);
    const ms = Math.max(1, Math.round(performance.now() - t0));
    setExtractedDomains(domains);
    appendLog(
      'Domain Extractor',
      'SUCCESS',
      lang === 'tr'
        ? `${domains.length} benzersiz domain ayıklandı.`
        : `Extracted ${domains.length} unique domains.`,
      ms
    );
  };

  const handleRunTask = (task: AutomationTask) => {
    if (task.type === 'csv-dedupe') {
      handleRunDedupe();
      setActiveTab('csv');
    } else if (task.type === 'domain-extract') {
      handleExtractDomains();
      setActiveTab('domains');
    } else if (task.type === 'rule-filter') {
      setActiveTab('csv');
      appendLog(task.name, 'SUCCESS', `Aktif filtre: ${displayedCsvRows.length} satır listelendi.`, 19);
    } else {
      setActiveTab('shopify');
      runShopifySimulation();
    }

    const updated = tasks.map((t) =>
      t.id === task.id
        ? { ...t, lastRun: 'Az önce', processedCount: t.processedCount + 1 }
        : t
    );
    setTasks(updated);
    localStorage.setItem(TASKS_KEY, JSON.stringify(updated));
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskName.trim()) return;
    const item: AutomationTask = {
      id: `task-${Date.now()}`,
      name: newTaskName.trim(),
      type: newTaskType,
      schedule: 'Manuel Tetikleyici',
      status: 'active',
      lastRun: 'Henüz çalışmadı',
      processedCount: 0,
    };
    const next = [item, ...tasks];
    setTasks(next);
    localStorage.setItem(TASKS_KEY, JSON.stringify(next));
    setNewTaskName('');
    appendLog('Task Created', 'SUCCESS', `Yeni görev eklendi: ${item.name}`, 8);
  };

  const handleResetDemo = () => {
    const parsed = parseCsvText(INITIAL_SAMPLE_CSV);
    setCsvHeaders(parsed.headers);
    setCsvRows(parsed.rows);
    setFilterVal('');
    setTasks(INITIAL_TASKS);
    setLogs([]);
    setInventoryRevision(value => value + 1);
    try { localStorage.removeItem(TASKS_KEY); } catch { /* Storage may be disabled. */ }
    setCsvStatusMsg(
      lang === 'tr' ? 'Demo verileri başlangıç durumuna sıfırlandı.' : 'Demo data reset to defaults.'
    );
  };

  const runShopifySimulation = () => {
    setSimStep(1);
    setTimeout(() => setSimStep(2), 450);
    setTimeout(() => {
      setSimStep(3);
      appendLog(
        'Shopify → SMS Simülasyonu',
        'SUCCESS',
        `Simüle edilen sipariş (${simCustomer} · ${simOrderAmount}) işlendi.`,
        55
      );
    }, 950);
  };

  // City / category distribution for lightweight visual chart
  const cityCounts = displayedCsvRows.reduce<Record<string, number>>((acc, row) => {
    const key = row['sehir'] || row[csvHeaders[1]] || 'Diğer';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  const maxCityCount = Math.max(1, ...Object.values(cityCounts));

  return (
    <div className="ops-shell">
      {/* Studio Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-[#0D1526] px-6 py-4">
        <div>
          <div className="flex items-center gap-2 text-xl font-semibold tracking-tight text-white">
            <Workflow className="h-5 w-5 text-emerald-300" />
            FlowForge
          </div>
          <p className="text-xs text-slate-400">
            {lang === 'tr'
              ? 'Operasyon çalışma alanı · CSV işlemleri tarayıcıda çalışır'
              : 'Operations workspace · CSV processing runs in your browser'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 hover:border-slate-500 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {lang === 'tr' ? 'Demo Verilerini Sıfırla' : 'Reset Demo Data'}
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 border-b border-slate-800 bg-[#080D18] px-6 py-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-[#0C1425] p-3">
          <div className="font-mono text-[11px] text-slate-400">
            {lang === 'tr' ? 'AKTİF CSV SATIRI' : 'ACTIVE CSV ROWS'}
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-white">{displayedCsvRows.length}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0C1425] p-3">
          <div className="font-mono text-[11px] text-slate-400">
            {lang === 'tr' ? 'BENZERSİZ DOMAIN' : 'UNIQUE DOMAINS'}
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-blue-400">{extractedDomains.length}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0C1425] p-3">
          <div className="font-mono text-[11px] text-slate-400">
            {lang === 'tr' ? 'OTOMASYON GÖREVİ' : 'AUTOMATION TASKS'}
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-emerald-400">{tasks.length}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0C1425] p-3">
          <div className="font-mono text-[11px] text-slate-400">
            {lang === 'tr' ? 'İŞLEM KAYDI' : 'EXECUTION LOGS'}
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-amber-300">{logs.length}</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 bg-[#0B1221] px-6 py-3">
        {(
          [
            ['inventory', Workflow, lang === 'tr' ? 'Stok ve fiyat' : 'Inventory & pricing'],
            ['csv', FileSpreadsheet, lang === 'tr' ? 'CSV işlemleri' : 'CSV workbench'],
            ['domains', Globe, lang === 'tr' ? 'Domain ayıklama' : 'Domain extraction'],
            ['tasks', Workflow, lang === 'tr' ? 'Görev ve geçmiş' : 'Tasks & history'],
            ['shopify', AlertTriangle, lang === 'tr' ? 'Shopify → SMS (demo)' : 'Shopify → SMS (demo)'],
            ['api', Settings, lang === 'tr' ? 'Entegrasyon ayarları (demo)' : 'Integration settings (demo)'],
          ] as const
        ).map(([key, Icon, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            aria-pressed={activeTab === key}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === key
                ? 'bg-emerald-300 text-slate-950'
                : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      <div hidden={activeTab !== 'inventory'}>
        <AutomationInventory key={inventoryRevision} lang={lang} log={appendLog} />
      </div>

      {/* TAB 1: REAL CSV UPLOAD, DEDUPE, RULE FILTER, INLINE EDIT & DOWNLOAD */}
      {activeTab === 'csv' && (
        <div className="space-y-6 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#0D1526] p-4">
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-blue-500/40 bg-blue-600/15 px-3.5 py-2 text-xs font-semibold text-blue-300 hover:bg-blue-600/25">
                <Upload className="h-3.5 w-3.5" />
                {lang === 'tr' ? 'Gerçek .CSV Dosyası Yükle' : 'Upload Real .CSV File'}
                <input type="file" accept=".csv,text/csv" onChange={handleFileUpload} className="hidden" />
              </label>

              <div className="flex items-center gap-2">
                <select
                  value={dedupeCol}
                  onChange={(e) => setDedupeCol(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 font-mono text-xs text-slate-200"
                >
                  {csvHeaders.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleRunDedupe}
                  className="rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  {lang === 'tr' ? 'Tekrarları Temizle' : 'Remove Duplicates'}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              <Download className="h-3.5 w-3.5" />
              {lang === 'tr'
                ? `Sonucu CSV İndir (${displayedCsvRows.length})`
                : `Export CSV (${displayedCsvRows.length})`}
            </button>
          </div>

          {/* Rule Filter Bar */}
          <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0D1526] p-4">
            <Filter className="h-4 w-4 text-blue-400" />
            <span className="font-mono text-xs text-slate-300">
              {lang === 'tr' ? 'Kural Filtresi:' : 'Rule Filter:'}
            </span>
            <select
              value={filterCol}
              onChange={(e) => setFilterCol(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-slate-200"
            >
              {csvHeaders.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
            <select
              value={filterOp}
              onChange={(e) => setFilterOp(e.target.value as typeof filterOp)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-slate-200"
            >
              <option value="contains">{lang === 'tr' ? 'İçerir' : 'Contains'}</option>
              <option value="equals">{lang === 'tr' ? 'Eşittir' : 'Equals'}</option>
              <option value="gt">{lang === 'tr' ? 'Büyüktür (>)' : 'Greater than (>)'}</option>
              <option value="lt">{lang === 'tr' ? 'Küçüktür (<)' : 'Less than (<)'}</option>
            </select>
            <input
              type="text"
              value={filterVal}
              onChange={(e) => setFilterVal(e.target.value)}
              placeholder={lang === 'tr' ? 'Örn: 1500 veya İstanbul' : 'e.g. 1500 or Ankara'}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
            />
            {filterVal && (
              <button
                type="button"
                onClick={() => setFilterVal('')}
                className="text-xs text-slate-400 hover:text-white"
              >
                {lang === 'tr' ? 'Filtreyi Temizle' : 'Clear'}
              </button>
            )}
          </div>

          {csvStatusMsg && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>{csvStatusMsg}</span>
            </div>
          )}

          {/* Editable Data Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="min-w-full divide-y divide-slate-800 text-left text-xs">
              <thead className="bg-[#0D1526] font-mono text-slate-300">
                <tr>
                  {csvHeaders.map((h) => (
                    <th key={h} className="px-3.5 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-[#090F1C]">
                {displayedCsvRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-900/60">
                    {csvHeaders.map((h) => (
                      <td key={h} className="px-2 py-1.5">
                        <input
                          type="text"
                          value={row[h] ?? ''}
                          onChange={(e) => handleCellEdit(rIdx, h, e.target.value)}
                          className="w-full min-w-[95px] rounded border border-transparent bg-transparent px-1.5 py-1 text-slate-200 focus:border-blue-500 focus:bg-slate-950 focus:outline-none"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Live Distribution Chart */}
          <div className="rounded-xl border border-slate-800 bg-[#0D1526] p-4">
            <div className="font-mono text-xs font-semibold text-blue-400">
              {lang === 'tr' ? 'CANLI VERİ DAĞILIMI (GÖRÜNEN SATIRLAR)' : 'LIVE DATASET DISTRIBUTION'}
            </div>
            <div className="mt-3 space-y-2">
              {Object.entries(cityCounts).map(([label, count]) => (
                <div key={label} className="flex items-center gap-3 text-xs">
                  <span className="w-28 truncate font-mono text-slate-300">{label}</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-900">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{ width: `${(count / maxCityCount) * 100}%` }}
                    />
                  </div>
                  <span className="w-8 text-right font-mono text-slate-400">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DOMAIN EXTRACTOR */}
      {activeTab === 'domains' && (
        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-2">
          <div>
            <label className="block font-mono text-xs font-semibold text-slate-300">
              {lang === 'tr' ? 'Ham Metin veya URL Listesi' : 'Raw Text or URL List'}
            </label>
            <textarea
              rows={9}
              value={rawUrlText}
              onChange={(e) => setRawUrlText(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-[#070C17] p-3.5 font-mono text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleExtractDomains}
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"
            >
              <Play className="h-3.5 w-3.5" />
              {lang === 'tr' ? 'Benzersiz Domainleri Çıkar' : 'Extract Unique Domains'}
            </button>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D1526] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-emerald-400">
                {lang === 'tr'
                  ? `Temizlenmiş Domainler (${extractedDomains.length})`
                  : `Deduplicated Domains (${extractedDomains.length})`}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {extractedDomains.map((dom) => (
                <span
                  key={dom}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-slate-200"
                >
                  {dom}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TASKS & EXECUTION HISTORY */}
      {activeTab === 'tasks' && (
        <div className="space-y-6 p-6">
          <div className="flex flex-col justify-between gap-3 md:flex-row">
            <form onSubmit={handleCreateTask} className="flex flex-1 flex-wrap gap-2">
              <input
                type="text"
                value={newTaskName}
                onChange={(e) => setNewTaskName(e.target.value)}
                placeholder={lang === 'tr' ? 'Yeni otomasyon görevi adı...' : 'New automation task name...'}
                className="min-w-[200px] flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs text-white"
              />
              <select
                value={newTaskType}
                onChange={(e) => setNewTaskType(e.target.value as AutomationTask['type'])}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200"
              >
                <option value="csv-dedupe">CSV Tekrar Temizleme</option>
                <option value="domain-extract">Domain Ayıklama</option>
                <option value="rule-filter">Kural Bazlı Filtre</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
              >
                <Plus className="h-3.5 w-3.5" />
                {lang === 'tr' ? 'Görev Ekle' : 'Add Task'}
              </button>
            </form>

            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                value={taskSearch}
                onChange={(e) => setTaskSearch(e.target.value)}
                placeholder={lang === 'tr' ? 'Görev ara...' : 'Search tasks...'}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2 pl-8 pr-3 text-xs text-white"
              />
            </div>
          </div>

          <div className="space-y-3">
            {tasks
              .filter((t) => t.name.toLowerCase().includes(taskSearch.toLowerCase()))
              .map((task) => (
                <div
                  key={task.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0D1526] p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{task.name}</span>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] ${
                          task.status === 'active'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {task.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-400">
                      {task.schedule} · Son çalışma: {task.lastRun} · İşlenen: {task.processedCount}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleRunTask(task)}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      <Play className="h-3 w-3" />
                      {lang === 'tr' ? 'Çalıştır' : 'Run'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = tasks.map((item) =>
                          item.id === task.id
                            ? { ...item, status: item.status === 'active' ? ('paused' as const) : ('active' as const) }
                            : item
                        );
                        setTasks(next);
                        localStorage.setItem(TASKS_KEY, JSON.stringify(next));
                      }}
                      className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:text-white"
                      title="Duraklat / Aktifleştir"
                    >
                      <Pause className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = tasks.filter((item) => item.id !== task.id);
                        setTasks(next);
                        localStorage.setItem(TASKS_KEY, JSON.stringify(next));
                      }}
                      className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-rose-400 hover:border-rose-500/50"
                      title="Sil"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
          </div>

          {/* Execution Logs */}
          <div className="rounded-xl border border-slate-800 bg-[#070C17] p-4">
            <div className="font-mono text-xs font-semibold text-slate-300">
              {lang === 'tr' ? 'İŞLEM GEÇMİŞİ VE LOG KAYITLARI' : 'EXECUTION HISTORY & LOGS'}
            </div>
            <div className="mt-3 space-y-2 font-mono text-xs">
              {logs.map((lg) => (
                <div
                  key={lg.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800/80 bg-[#0B1222] px-3 py-2"
                >
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className="text-slate-400">[{lg.timestamp}]</span>
                    <span className={`rounded px-1.5 py-0.5 text-[10px] ${lg.status === 'ERROR' ? 'bg-rose-500/15 text-rose-200' : lg.status === 'WARNING' ? 'bg-amber-500/15 text-amber-200' : 'bg-emerald-500/15 text-emerald-200'}`}>
                      {lang === 'tr' ? { SUCCESS: 'Başarılı', WARNING: 'Uyarı', ERROR: 'Başarısız' }[lg.status] : lg.status}
                    </span>
                    <strong className="break-all text-slate-100">{lg.taskName}</strong>
                    <span className="min-w-0 break-words text-slate-300">{lg.summary}</span>
                  </div>
                  <span className="text-[11px] text-slate-400">{lg.durationMs} ms</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SHOPIFY -> SMS INTERACTIVE WORKFLOW SIMULATION */}
      {activeTab === 'shopify' && (
        <div className="space-y-6 p-6">
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <div>
              <strong>{lang === 'tr' ? 'Simülasyon Bildirimi:' : 'Simulation Disclosure:'}</strong>{' '}
              {lang === 'tr'
                ? 'Bu bölüm gerçek bir Shopify mağazasına veya gerçek bir SMS operatörüne bağlı değildir. Müşteri projelerinde kurulacak webhook → filtre → SMS mimarisinin çalışma mantığını göstermek için hazırlanmış interaktif bir simülasyondur.'
                : 'This module is NOT connected to a live Shopify store or real SMS gateway. It interactively visualizes how a webhook → validation → SMS automation pipeline operates in production builds.'}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0D1526] p-5 lg:col-span-5">
              <h4 className="font-mono text-xs font-bold text-blue-400">
                {lang === 'tr' ? 'SİMÜLE EDİLEN SİPARİŞ TETİKLEYİCİSİ' : 'SIMULATED ORDER PAYLOAD'}
              </h4>
              <div>
                <label className="block text-xs text-slate-400">
                  {lang === 'tr' ? 'Müşteri Adı' : 'Customer Name'}
                </label>
                <input
                  type="text"
                  value={simCustomer}
                  onChange={(e) => setSimCustomer(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400">
                  {lang === 'tr' ? 'Sipariş Tutarı' : 'Order Total'}
                </label>
                <input
                  type="text"
                  value={simOrderAmount}
                  onChange={(e) => setSimOrderAmount(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
                />
              </div>
              <button
                type="button"
                onClick={runShopifySimulation}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"
              >
                <Play className="h-3.5 w-3.5" />
                {lang === 'tr' ? 'Webhook Akışını Simüle Et' : 'Simulate Webhook Flow'}
              </button>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-800 bg-[#0D1526] p-5 lg:col-span-7">
              <div className="font-mono text-xs font-bold text-slate-300">
                {lang === 'tr' ? 'ADIM ADIM BORU HATTI AKIŞI' : 'STEP-BY-STEP PIPELINE EXECUTION'}
              </div>

              {[
                {
                  step: 1,
                  title: '1. Shopify Webhook (orders/create)',
                  desc: `JSON Payload alındı: { customer: "${simCustomer}", total: "${simOrderAmount}" }`,
                },
                {
                  step: 2,
                  title: '2. Python / Backend Doğrulama & Şablon Oluşturma',
                  desc: `Telefon formatı doğrulandı ve kişiselleştirilmiş sipariş onay metni hazırlandı.`,
                },
                {
                  step: 3,
                  title: '3. SMS Sağlayıcı İsteği (Simüle Edilen Çıktı)',
                  desc: `[SİMÜLASYON] Sayın ${simCustomer}, ${simOrderAmount} tutarındaki siparişiniz onaylandı.`,
                },
              ].map((node) => {
                const active = simStep >= node.step;
                return (
                  <div
                    key={node.step}
                    className={`rounded-xl border p-3.5 transition ${
                      active
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-100'
                        : 'border-slate-800 bg-slate-950/70 text-slate-400'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold">{node.title}</div>
                    <div className="mt-1 text-xs">{node.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: API INTEGRATION CONFIG */}
      {activeTab === 'api' && (
        <div className="space-y-4 p-6">
          <div className="max-w-xl space-y-4 rounded-xl border border-slate-800 bg-[#0D1526] p-5">
            <h4 className="font-mono text-xs font-bold text-blue-400">
              {lang === 'tr' ? 'WEBHOOK & YENİDEN DENEME YAPILANDIRMASI (YEREL DEMO)' : 'WEBHOOK & RETRY CONFIG (LOCAL DEMO)'}
            </h4>
            <div>
              <label className="block text-xs text-slate-400">Hedef Webhook Endpoint</label>
              <input
                type="text"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400">Hata Durumunda Tekrar Deneme (Retry)</label>
              <select
                value={retryCount}
                onChange={(e) => setRetryCount(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white"
              >
                <option value="1">1 Deneme</option>
                <option value="3">3 Deneme (Exponential Backoff)</option>
                <option value="5">5 Deneme</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() =>
                setSavedSettingsNote(
                  lang === 'tr'
                    ? 'Ayarlar tarayıcı oturumuna kaydedildi (Gerçek dış API bağlantısı bulunmaz).'
                    : 'Saved to local session (No external API connection active).'
                )
              }
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              {lang === 'tr' ? 'Yapılandırmayı Kaydet' : 'Save Configuration'}
            </button>
            {savedSettingsNote && <p className="text-xs text-emerald-300">{savedSettingsNote}</p>}
          </div>
        </div>
      )}
    </div>
  );
};
