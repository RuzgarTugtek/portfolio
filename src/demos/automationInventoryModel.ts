import { parseCsvText, serializeToCsv } from '../utils/csvEngine.ts';

type Product = { sku: string; name: string; stock: number; price: number };
export type InventoryRow = { sku: string; name: string; previous?: Product; current?: Product; state: 'added' | 'removed' | 'changed' | 'same' };
const keys = ['sku', 'name', 'stock', 'price'];

export function readInventory(text: string): Product[] {
  const { headers, rows } = parseCsvText(text.replace(/^\uFEFF/, ''));
  if (!keys.every(key => headers.includes(key)) || !rows.length) throw new Error('HEADER');
  const seen = new Set<string>();
  return rows.map(({ sku, name, stock, price }) => {
    if (!sku || !name || seen.has(sku) || !/^\d+$/.test(stock) || !/^\d+(?:[.,]\d{1,2})?$/.test(price)) {
      throw new Error('ROW');
    }
    seen.add(sku);
    const units = Number(stock);
    const amount = Math.round(Number(price.replace(',', '.')) * 100);
    if (!Number.isSafeInteger(units) || !Number.isSafeInteger(amount)) throw new Error('ROW');
    return { sku, name, stock: units, price: amount };
  });
}

export function compareInventory(previous: Product[], current: Product[]): InventoryRow[] {
  const before = new Map(previous.map(product => [product.sku, product]));
  const after = new Map(current.map(product => [product.sku, product]));
  return [...new Set([...after.keys(), ...before.keys()])].map(sku => {
    const old = before.get(sku);
    const next = after.get(sku);
    const state = !old ? 'added' : !next ? 'removed' :
      old.name !== next.name || old.stock !== next.stock || old.price !== next.price ? 'changed' : 'same';
    return { sku, name: next?.name ?? old!.name, previous: old, current: next, state };
  });
}

const columns = ['sku', 'name', 'previous_stock', 'stock', 'previous_price', 'price', 'status'];
const money = (amount?: number) => amount === undefined ? '' : (amount / 100).toFixed(2);
const safe = (value: string) => /^\s*[=+\-@]/.test(value) ? "'" + value : value;

export function inventoryOutput(rows: InventoryRow[], excel: boolean) {
  const records = rows.map(({sku, name, previous, current, state}) => [
    sku, name, previous?.stock ?? '', current?.stock ?? '', money(previous?.price), money(current?.price), state,
  ].map(String));
  if (!excel) return '\uFEFF' + serializeToCsv(columns, records.map(values =>
    Object.fromEntries(columns.map((key, index) => [key, safe(values[index])]))));
  const xmlEscape = (value: string) => value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const cells = [columns, ...records].map((row, index) => '<Row>' + row.map((cell, field) =>
    '<Cell><Data ss:Type="' + (index > 0 && field >= 2 && field <= 5 && cell ? 'Number' : 'String') + '">' + xmlEscape(cell) + '</Data></Cell>').join('') + '</Row>');
  return '<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?>' +
    '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">' +
    '<Worksheet ss:Name="Inventory"><Table>' + cells.join('') + '</Table></Worksheet></Workbook>';
}
