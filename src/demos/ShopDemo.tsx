import { useEffect, useState } from 'react';
import type { Lang } from '../types/portfolio';
import { changeQuantity, matchesProduct, type Cart } from '../utils/storefront';
import './atelier.css';

import { ShopAdmin } from './ShopAdmin';
import { initialCategories, initialProducts, stored, type Campaign, type DemoOrder } from './shopModel';

export function ShopDemo({lang}: {lang: Lang}) {
  const tr = lang === 'tr';
  const [products, setProducts] = useState(() => stored('atelier-products-v1', initialProducts));
  const [categories, setCategories] = useState(() => stored('atelier-categories-v1', initialCategories));
  const [campaign, setCampaign] = useState(() => stored<Campaign>('atelier-campaign-v1', {code:'VEY10',percent:10}));
  const [orders, setOrders] = useState(() => stored<DemoOrder[]>('atelier-orders-v1', []));
  const [admin, setAdmin] = useState(false);
  const [promo, setPromo] = useState('');
  const [placedMessage, setPlacedMessage] = useState('');
  const categoryLabel = (key: string) => ({
    outer: tr ? 'Dış giyim' : 'Outerwear', dress: tr ? 'Elbise' : 'Dresses', shirt: tr ? 'Üst giyim' : 'Tops'
  }[key] ?? key);

  const [cart, setCart] = useState<Cart>(() => stored('atelier-cart-v1', {}));
  const [saved, setSaved] = useState<string[]>(() => stored('atelier-saved-v1', []));
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [detail, setDetail] = useState<string>();
  const [size, setSize] = useState('M');
  const [cartOpen, setCartOpen] = useState(false);

  const money = (value: number) => new Intl.NumberFormat(tr ? 'tr-TR' : 'en-GB', {style:'currency',currency:'TRY',maximumFractionDigits:0}).format(value);
  useEffect(() => {
    try { localStorage.setItem('atelier-cart-v1', JSON.stringify(cart)); localStorage.setItem('atelier-saved-v1', JSON.stringify(saved)); } catch { /* Private browsing may block storage. */ }
  }, [cart,saved]);
  useEffect(() => {
    try {
      localStorage.setItem('atelier-products-v1', JSON.stringify(products));
      localStorage.setItem('atelier-categories-v1', JSON.stringify(categories));
      localStorage.setItem('atelier-campaign-v1', JSON.stringify(campaign));
      localStorage.setItem('atelier-orders-v1', JSON.stringify(orders));
    } catch { /* Storage can be disabled by the browser. */ }
  }, [products,categories,campaign,orders]);
  const visible = products.filter(p => (filter === 'all' || (filter === 'saved' ? saved.includes(p.id) : p.category === filter)) &&
    matchesProduct(p.names, query, lang));
  const lines = Object.entries(cart).flatMap(([key, count]) => {
    const [id, variant] = key.split(':');
    const product = products.find(p => p.id === id);
    return product && Number.isInteger(count) && count > 0 ? [{key, variant, product, count}] : [];
  });
  const units = (id: string) => lines.filter(l => l.product.id === id).reduce((n,l) => n + l.count,0);
  const subtotal = lines.reduce((n,l) => n + l.product.price*l.count,0);
  const discount = promo.trim().toUpperCase() === campaign.code ? campaign.percent : 0;
  const total = Math.round(subtotal * (100 - discount)) / 100;
  function checkout() {
    if (products.some(p => units(p.id) > p.stock)) {
      setPlacedMessage(tr ? 'Sepetteki ürünler için stok yetersiz.' : 'There is insufficient stock for this bag.');
      return;
    }
    setOrders([...orders,{id:crypto.randomUUID(),date:new Date().toISOString(),items:lines.reduce((n,l) => n+l.count,0),total}]);
    setProducts(products.map(p => ({...p,stock:p.stock-units(p.id)})));
    setCart({});
    setPromo('');
    setPlacedMessage(tr ? 'Demo sipariş oluşturuldu.' : 'Demo order placed.');
  }
  return <section className="atelier">
    <header className="atelier-nav"><a href="#/">{tr ? 'Portföy' : 'Portfolio'}</a><strong>ATELIER VEY</strong><div className="atelier-nav-actions"><button aria-pressed={admin} onClick={() => setAdmin(!admin)}>{admin ? (tr ? "Mağazaya dön" : "Back to store") : (tr ? "Yönetim" : "Admin")}</button><button onClick={() => setCartOpen(!cartOpen)} aria-expanded={cartOpen}>{tr ? 'Sepet' : 'Bag'} ({lines.reduce((n,l) => n+l.count,0)})</button></div></header>
    <aside className="atelier-demo">{tr ? 'Kurgusal mağaza demosu. Sipariş ve ödeme simülasyondur.' : 'Fictional store demo. Orders and payments are simulated.'}</aside>
    {admin ? <ShopAdmin {...{tr,products,setProducts,categories,setCategories,campaign,setCampaign,orders,money}}/> : <>
    <div className="atelier-hero"><div><p>{tr ? 'GÜNLÜK KOLEKSİYON' : 'THE EVERYDAY EDIT'}</p><h1>{tr ? 'Sade çizgiler. Güçlü duruş.' : 'Quiet lines. A strong silhouette.'}</h1><button onClick={() => document.getElementById('atelier-collection')?.scrollIntoView()}>{tr ? 'Koleksiyonu keşfet' : 'Explore the collection'} ↘</button></div><img src="images/atelier/coat.webp" alt={tr ? 'Koleksiyondan bir moda çekimi' : 'Editorial photo from the collection'}/></div>
    {cartOpen && <section className="atelier-bag" aria-label={tr ? 'Sepet' : 'Shopping bag'}><h2>{tr ? 'Alışveriş sepeti' : 'Shopping bag'}</h2>
      {lines.map(({key, product, variant, count}) => <div key={key}><span>{product.names[tr?0:1]} · {variant} × {count}</span><button aria-label={tr?'Bir adet çıkar':'Remove one'} onClick={() => setCart(current => changeQuantity(current, key, -1))}>−</button></div>)}
      <label className="atelier-promo">{tr ? 'Kampanya kodu' : 'Promo code'} <input value={promo} onChange={e=>setPromo(e.target.value)} placeholder={campaign.code}/></label>
      <p>{money(total)} {discount > 0 && <small>· %{discount} {tr ? 'indirim' : 'off'}</small>}</p>
      <button disabled={!lines.length} onClick={checkout}>{tr ? 'Demo sipariş oluştur' : 'Place demo order'}</button>
      <p role="status">{placedMessage}</p>
    </section>}
    <section id="atelier-collection" className="atelier-collection"><h2>{tr?'Koleksiyon':'Collection'}</h2>
      <div className="atelier-filters"><input aria-label={tr?'Ürün ara':'Search products'} placeholder={tr?'Ürün ara':'Search products'} value={query} onChange={e=>setQuery(e.target.value)}/>
      <select aria-label={tr?'Kategori':'Category'} value={filter} onChange={e=>setFilter(e.target.value)}>
        <option value="all">{tr ? 'Tümü' : 'All'}</option>
        {categories.map(c => <option key={c} value={c}>{categoryLabel(c)}</option>)}
        <option value="saved">{tr ? 'Favoriler' : 'Favourites'}</option>
      </select></div>
      <div className="atelier-grid">{visible.map(p=><article key={p.id}>
        <button className="atelier-photo" aria-expanded={detail===p.id} onClick={()=>{setDetail(detail===p.id?undefined:p.id);setSize('M');}}><img loading="lazy" src={'images/atelier/'+p.photo} alt={p.names[tr?0:1]}/></button>
        <div className="atelier-product"><h3><button onClick={()=>{setDetail(detail===p.id?undefined:p.id);setSize('M');}}>{p.names[tr?0:1]}</button></h3><span>{money(p.price)}</span><button aria-pressed={saved.includes(p.id)} aria-label={(tr?'Favori: ':'Favourite: ')+p.names[tr?0:1]} onClick={()=>setSaved(saved.includes(p.id)?saved.filter(id=>id!==p.id):[...saved,p.id])}>{saved.includes(p.id)?'♥':'♡'}</button></div>
        {detail===p.id && <div className="atelier-actions"><select aria-label={tr?'Beden':'Size'} value={size} onChange={e=>setSize(e.target.value)}>{['S','M','L'].map(s=><option key={s}>{s}</option>)}</select><button disabled={units(p.id) >= p.stock} onClick={()=>{const key=p.id+':'+size;setCart(current => changeQuantity(current, key, 1));setPlacedMessage('');setCartOpen(true);}}>{units(p.id) >= p.stock ? (tr?'Stok yok':'Out of stock') : (tr?'Sepete ekle':'Add to bag')}</button></div>}
      </article>)}</div>{!visible.length && <p>{tr?'Ürün bulunamadı.':'No products found.'}</p>}
    </section>
    </>}
  </section>;
}
