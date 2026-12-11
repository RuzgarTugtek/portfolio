import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compareInventory, inventoryOutput, readInventory } from '../src/demos/automationInventoryModel.ts';

test('compares inventory by SKU and normalizes cents and stock', () => {
  const before = readInventory('sku;name;stock;price\nOLD;Withdrawn;0;10,90\nA;Test;3;45,10');
  const after = readInventory('\ufeffsku,name,stock,price\nB,New item,4,25.00\nA,Test,1,45.15');
  const [added, changed, removed] = compareInventory(before, after);
  assert.deepEqual([added.state, changed.state, removed.state], ['added', 'changed', 'removed']);
  assert.deepEqual([changed.previous.price, changed.current.price, changed.current.stock], [4510, 4515, 1]);
});

test('rejects malformed, duplicate and unsafe numerical records', () => {
  for (const csv of ['other,name,stock,price\nA,Test,5,10', 'sku,name,stock,price\nA,First,5,10\nA,Second,2,90',
    'sku,name,stock,price\nA,Test,-5,10', 'sku,name,stock,price\nA,Test,9007199254740992,10']) {
    assert.throws(() => readInventory(csv));
  }
});

test('exports safe CSV and Excel XML with escaped labels and numeric prices', () => {
  const rows = compareInventory([], readInventory('sku,name,stock,price\nA,=2+3 & <name>,5,10.20'));
  const csv = inventoryOutput(rows, false);
  const xml = inventoryOutput(rows, true);
  assert.ok(csv.startsWith('\ufeffsku,name'));
  assert.match(csv, /'=2\+3 & <name>/);
  assert.match(xml, /ss:Type="Number">10\.20/);
  assert.match(xml, /=2\+3 &amp; &lt;name&gt;/);
});
