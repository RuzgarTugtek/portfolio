import { useState, type FormEvent } from 'react';
import { images, type Campaign, type DemoOrder, type Product } from './shopModel';

export function ShopAdmin({ tr, products, setProducts, categories, setCategories, campaign, setCampaign, orders, money }: {
  tr: boolean;
  products: Product[];
  setProducts: (products: Product[]) => void;
  categories: string[];
  setCategories: (categories: string[]) => void;
  campaign: Campaign;
  setCampaign: (campaign: Campaign) => void;
  orders: DemoOrder[];
  money: (value: number) => string;
}) {
  const blank = () => ({ id: '', names: ['', ''] as [string, string], category: categories[0], price: 0, stock: 0, photo: images[0] });
  const [draft, setDraft] = useState<Product>(blank);
  const [nextCategory, setNextCategory] = useState('');
  const [discount, setDiscount] = useState(campaign);
  const [status, setStatus] = useState('');
  function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const names = draft.names.map(n => n.trim()) as Product['names'];
    if (names.some(n => !n) || !categories.includes(draft.category)) return;
    const saved = {...draft, names, id: draft.id || crypto.randomUUID()};
    setProducts(draft.id ? products.map(p => p.id === saved.id ? saved : p) : [...products, saved]);
    setDraft(blank());
    setStatus(tr ? 'Ürün kaydedildi.' : 'Product saved.');
  }
  return <section className="atelier-admin atelier-collection">
    <h2>{tr ? 'Mağaza yönetimi' : 'Store administration'}</h2>
    <p>{tr ? 'Yönetim demosu. Kayıtlar bu tarayıcıda saklanır. Gerçek sunucu ve ödeme bağlantısı yoktur.' : 'Admin demo. Records stay in this browser. No live server or payment connection.'}</p>
    <div className="atelier-admin-columns">
      <form onSubmit={saveProduct}>
        <h3>{draft.id ? (tr ? 'Ürünü düzenle' : 'Edit product') : (tr ? 'Ürün ekle' : 'Add product')}</h3>
        <label>{tr ? 'Türkçe ürün adı' : 'Turkish product name'}<input required maxLength={75} value={draft.names[0]} onChange={e => setDraft({...draft,names:[e.target.value,draft.names[1]]})}/></label>
        <label>{tr ? 'İngilizce ürün adı' : 'English product name'}<input required maxLength={75} value={draft.names[1]} onChange={e => setDraft({...draft,names:[draft.names[0],e.target.value]})}/></label>
        <label>{tr ? 'Kategori' : 'Category'}<select value={draft.category} onChange={e => setDraft({...draft,category:e.target.value})}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
        <label>{tr ? 'Fiyat (TL)' : 'Price (TRY)'}<input required type="number" min="1" max="1000000" value={draft.price || ''} onChange={e => setDraft({...draft,price:Number(e.target.value)})}/></label>
        <label>{tr ? 'Stok' : 'Stock'}<input required type="number" min="0" max="100000" value={draft.stock} onChange={e => setDraft({...draft,stock:Number(e.target.value)})}/></label>
        <label>{tr ? 'Görsel' : 'Image'}<select value={draft.photo} onChange={e => setDraft({...draft,photo:e.target.value})}>{images.map((image,index) => <option key={image} value={image}>{[tr?'Palto':'Coat',tr?'Elbise':'Dress',tr?'Beyaz üst':'White top'][index]}</option>)}</select></label>
        <button type="submit">{tr ? 'Ürünü kaydet' : 'Save product'}</button>
      </form>
      <div><h3>{tr ? 'Ürün ve stok listesi' : 'Products and stock'}</h3>
        <ul>{products.map(p => <li key={p.id}><span><strong>{p.names[tr ? 0 : 1]}</strong><br/>{money(p.price)} · {p.stock} {tr ? 'adet' : 'in stock'}</span>
          <button onClick={() => {setDraft(p);setStatus('');}}>{tr ? 'Düzenle' : 'Edit'}</button></li>)}</ul>
        <form onSubmit={event => {
          event.preventDefault();
          const value = nextCategory.trim();
          if (value && !['all', 'saved'].includes(value.toLowerCase()) && !categories.some(c => c.toLowerCase() === value.toLowerCase())) {setCategories([...categories,value]);setNextCategory('');}
        }}><label>{tr ? 'Yeni kategori' : 'New category'}<input required maxLength={35} value={nextCategory} onChange={e => setNextCategory(e.target.value)}/></label>
          <button>{tr ? 'Kategori ekle' : 'Add category'}</button></form>
      </div>
      <form onSubmit={event => { event.preventDefault(); const code=discount.code.trim().toUpperCase(); if (!code) return; setCampaign({...discount,code}); setStatus(tr?'Kampanya kaydedildi.':'Campaign saved.'); }}>
        <h3>{tr ? 'Kampanya' : 'Campaign'}</h3>
        <label>{tr ? 'İndirim kodu' : 'Discount code'}<input required maxLength={20} value={discount.code} onChange={e => setDiscount({...discount,code:e.target.value})}/></label>
        <label>{tr ? 'İndirim oranı (%)' : 'Discount (%)'}<input required type="number" min="0" max="90" value={discount.percent} onChange={e => setDiscount({...discount,percent:Number(e.target.value)})}/></label>
        <button>{tr ? 'Kampanyayı kaydet' : 'Save campaign'}</button>
      </form>
      <section><h3>{tr ? 'Demo siparişler' : 'Demo orders'}</h3>
        {orders.length ? <ul>{[...orders].reverse().map(o => <li key={o.id}><span>#{o.id.slice(0,8)} · {new Date(o.date).toLocaleDateString(tr?'tr':'en')} · {o.items} {tr?'ürün':'items'}</span><strong>{money(o.total)}</strong></li>)}</ul> : <p>{tr ? 'Henüz bu tarayıcıda örnek sipariş yok.' : 'No sample orders have been placed in this browser.'}</p>}
        <h3>{tr ? 'Satış grafiği · Örnek veri' : 'Sales chart · Sample data'}</h3>
        <div className="atelier-sales" role="img" aria-label={tr ? 'Dört hafta: 12, 21, 17 ve 28 örnek sipariş' : 'Four weeks: 12, 21, 17 and 28 sample orders'}>{[12,21,17,28].map((v,i) => <div key={i}><span>{v}</span><i style={{height:v*3}}/><small>{i+1}</small></div>)}</div>
      </section>
    </div>
    <p role="status">{status}</p>
  </section>;
}
