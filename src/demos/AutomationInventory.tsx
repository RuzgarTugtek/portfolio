import { useState } from 'react';
import type { Lang, ExecutionLog } from '../types/portfolio';
import { compareInventory, inventoryOutput, readInventory } from './automationInventoryModel';

const previousSample = `sku,name,stock,price
ST-041,Vela Linen Shirt,72,32.90
ST-089,Atlas Travel Bag,14,86.00
ST-132,Linea Desk Lamp,28,59.00
ST-155,Nova Ceramic Set,34,46.50`;
const currentSample = `sku,name,stock,price
ST-041,Vela Linen Shirt,58,36.90
ST-089,Atlas Travel Bag,0,86.00
ST-132,Linea Desk Lamp,28,59.00
ST-190,Terra Glass Set,47,39.90`;

type Props = { lang: Lang; log: (name: string, status: ExecutionLog['status'], summary: string) => void };
export function AutomationInventory({ lang, log }: Props) {
  const tr = lang === 'tr';
  const [baseline, setBaseline] = useState(() => readInventory(previousSample));
  const [catalog, setCatalog] = useState(() => readInventory(currentSample));
  const [changedOnly, setChangedOnly] = useState(false);
  const [notice, setNotice] = useState<{ text: string; failed: boolean }>();
  const rows = compareInventory(baseline, catalog);
  const visible = changedOnly ? rows.filter(row => row.state !== 'same') : rows;
  const labels = tr ? { added: 'Yeni', removed: 'Listeden çıktı', changed: 'Değişti', same: 'Aynı' } :
    { added: 'New', removed: 'Removed', changed: 'Changed', same: 'Unchanged' };
  const currency = new Intl.NumberFormat(tr ? 'tr-TR' : 'en-GB', {style:'currency',currency:'TRY'});

  async function load(file: File | undefined, target: 'baseline' | 'catalog') {
    if (!file) return;
    const name = (tr ? 'Stok CSV aktarımı: ' : 'Inventory CSV import: ') + file.name;
    try {
      if (file.size > 4 * 1024 * 1024) throw Error('SIZE');
      const records = readInventory(await file.text());
      (target === 'baseline' ? setBaseline : setCatalog)(records);
      const text = tr ? `${records.length} ürün karşılaştırmaya eklendi.` : `${records.length} products imported.`;
      setNotice({ text, failed: false });
      log(name, 'SUCCESS', text);
    } catch {
      const text = tr ? 'CSV reddedildi. sku, name, stock, price alanlarını, benzersiz SKU kodlarını ve 4 MB sınırını kontrol edin.' :
        'CSV rejected. Check the sku, name, stock, price columns, unique SKU values and the 4 MB limit.';
      setNotice({ text, failed: true });
      log(name, 'ERROR', text);
    }
  }

  function download(excel: boolean) {
    const blob = new Blob([inventoryOutput(visible, excel)], {type: excel ? 'application/xml;charset=utf-8' : 'text/csv;charset=utf-8'});
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = 'flowforge-inventory.' + (excel ? 'xml' : 'csv');
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    log(excel ? 'Excel XML export' : 'Inventory CSV export', 'SUCCESS', String(visible.length));
  }

  return <section className="ops-inventory" aria-labelledby="inventory-heading">
    <div className="ops-section-head"><div><h3 id="inventory-heading">{tr ? 'Stok ve fiyat takibi' : 'Inventory & pricing'}</h3>
      <p>{tr ? 'İki ürün listesini SKU koduna göre karşılaştırın. Başlangıç verileri örnektir.' :
        'Compare two product lists by SKU. The starting catalog is sample data.'}</p></div>
      <div className="ops-export">
        <button onClick={() => download(false)} disabled={!visible.length}>CSV</button>
        <button onClick={() => download(true)} disabled={!visible.length}>Excel XML</button>
      </div></div>
    <div className="ops-stats">
      <div><span>{tr ? 'Güncel ürün' : 'Current products'}</span><strong>{catalog.length}</strong></div>
      <div><span>{tr ? 'Stoku tükenen' : 'Out of stock'}</span><strong>{catalog.filter(item => item.stock === 0).length}</strong></div>
      <div><span>{tr ? 'Fiyatı değişen' : 'Price changes'}</span><strong>{rows.filter(row => row.previous && row.current && row.previous.price !== row.current.price).length}</strong></div>
    </div>
    <ol className="ops-flow" aria-label={tr ? 'İş akışı' : 'Data workflow'}>
      {(tr ? ['CSV içe aktar', 'SKU ile eşleştir', 'Farkları dışa aktar'] : ['Import CSV', 'Match SKUs', 'Export changes']).map((step, index) =>
        <li key={step}><span aria-hidden="true">{index + 1}</span>{step}</li>)}
    </ol>
    <div className="ops-controls">
      {(['baseline', 'catalog'] as const).map(target => <label key={target}>
        {target === 'baseline' ? (tr ? 'Önceki katalog CSV' : 'Previous catalog CSV') : (tr ? 'Güncel katalog CSV' : 'Current catalog CSV')}
        <input type="file" accept=".csv,text/csv" onChange={event => {
          void load(event.target.files?.[0], target); event.target.value = '';
        }} />
      </label>)}
    </div>
    <p className="ops-columns">{tr ? 'Gerekli sütunlar' : 'Required columns'} <code>sku, name, stock, price</code></p>
    {notice && <p role={notice.failed ? 'alert' : 'status'} className={notice.failed ? 'ops-error' : 'ops-ok'}>{notice.text}</p>}
    <label className="ops-check"><input type="checkbox" checked={changedOnly} onChange={event => setChangedOnly(event.target.checked)} />
      {tr ? 'Yalnızca değişiklikler' : 'Changes only'}</label>
    <div className="ops-table-wrap">
      <table className="ops-table">
        <thead><tr>{(tr ? ['Ürün', 'Stok (önceki → güncel)', 'Fiyat (önceki → güncel)', 'Durum'] :
          ['Product', 'Stock (prior → current)', 'Price (prior → current)', 'Status']).map(title => <th key={title} scope="col">{title}</th>)}</tr></thead>
        <tbody>{visible.map(row => <tr key={row.sku}><th scope="row">{row.name}<small>{row.sku}</small></th>
          <td>{row.previous?.stock ?? '—'} → {row.current?.stock ?? '—'}</td>
          <td>{row.previous ? currency.format(row.previous.price / 100) : '—'} → {row.current ? currency.format(row.current.price / 100) : '—'}</td>
          <td><span className={'ops-state ops-state-' + row.state}>{labels[row.state]}</span></td>
        </tr>)}</tbody>
      </table>
      {!visible.length && <p>{tr ? 'Karşılaştırılacak değişiklik yok.' : 'No changes to show.'}</p>}
    </div>
  </section>;
}
