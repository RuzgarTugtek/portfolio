import { useEffect, useState } from 'react';
import type { Lang } from '../types/portfolio';
import { changeQuantity, matchesProduct, type Cart } from '../utils/storefront';
import './atelier.css';

const pieces = [
  { id:'coat', names:['Kuşaklı palto', 'Belted coat'], category:'outer', price:2890, photo:'coat.webp' },
  { id:'dress', names:['Kırmızı maksi elbise', 'Red maxi dress'], category:'dress', price:1590, photo:'dress.webp' },
  { id:'shirt', names:['Beyaz üst', 'White top'], category:'shirt', price:990, photo:'shirt.webp' },
];
function read<T,>(key: string, fallback: T): T {
  try {return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback;}
  catch { return fallback; }
}
export function ShopDemo({lang}: {lang: Lang}) {
  const tr = lang === 'tr';
  const [cart, setCart] = useState<Cart>(() => read('atelier-cart-v1', {}));
  const [saved, setSaved] = useState<string[]>(() => read('atelier-saved-v1', []));
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [detail, setDetail] = useState<string>();
  const [size, setSize] = useState('M');
  const [cartOpen, setCartOpen] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const money = (value: number) => new Intl.NumberFormat(tr ? 'tr-TR' : 'en-GB', {style:'currency',currency:'TRY',maximumFractionDigits:0}).format(value);
  useEffect(() => {
    try { localStorage.setItem('atelier-cart-v1', JSON.stringify(cart)); localStorage.setItem('atelier-saved-v1', JSON.stringify(saved)); } catch { /* Private browsing may block storage. */ }
  }, [cart,saved]);
  const visible = pieces.filter(p => (filter === 'all' || (filter === 'saved' ? saved.includes(p.id) : p.category === filter)) &&
    matchesProduct(p.names, query, lang));
  const lines = Object.entries(cart).flatMap(([key, count]) => {
    const [id, variant] = key.split(':');
    const product = pieces.find(p => p.id === id);
    return product && Number.isInteger(count) && count > 0 ? [{key, variant, product, count}] : [];
  });
  return <section className="atelier">
    <header className="atelier-nav"><a href="#/">{tr ? 'Portföy' : 'Portfolio'}</a><strong>ATELIER VEY</strong><button onClick={() => setCartOpen(!cartOpen)} aria-expanded={cartOpen}>{tr ? 'Sepet' : 'Bag'} ({lines.reduce((n,l) => n+l.count,0)})</button></header>
    <aside className="atelier-demo">{tr ? 'Kurgusal mağaza demosu. Sipariş ve ödeme simülasyondur.' : 'Fictional store demo. Orders and payments are simulated.'}</aside>
    <div className="atelier-hero"><div><p>{tr ? 'GÜNLÜK KOLEKSİYON' : 'THE EVERYDAY EDIT'}</p><h1>{tr ? 'Sade çizgiler. Güçlü duruş.' : 'Quiet lines. A strong silhouette.'}</h1><button onClick={() => document.getElementById('atelier-collection')?.scrollIntoView()}>{tr ? 'Koleksiyonu keşfet' : 'Explore the collection'} ↘</button></div><img src="images/atelier/coat.webp" alt={tr ? 'Koleksiyondan bir moda çekimi' : 'Editorial photo from the collection'}/></div>
    {cartOpen && <section className="atelier-bag" aria-label={tr ? 'Sepet' : 'Shopping bag'}><h2>{tr ? 'Alışveriş sepeti' : 'Shopping bag'}</h2>
      {lines.map(({key, product, variant, count}) => <div key={key}><span>{product.names[tr?0:1]} · {variant} × {count}</span><button aria-label={tr?'Bir adet çıkar':'Remove one'} onClick={() => setCart(current => changeQuantity(current, key, -1))}>−</button></div>)}
      <p>{money(lines.reduce((n,l) => n + l.product.price*l.count,0))}</p>
      <button disabled={!lines.length} onClick={() => {setCart({});setOrdered(true);}}>{tr ? 'Demo sipariş oluştur' : 'Place demo order'}</button>
      {ordered && <p role="status">{tr ? 'Demo sipariş oluşturuldu.' : 'Demo order placed.'}</p>}
    </section>}
    <section id="atelier-collection" className="atelier-collection"><h2>{tr?'Koleksiyon':'Collection'}</h2>
      <div className="atelier-filters"><input aria-label={tr?'Ürün ara':'Search products'} placeholder={tr?'Ürün ara':'Search products'} value={query} onChange={e=>setQuery(e.target.value)}/>
      <select aria-label={tr?'Kategori':'Category'} value={filter} onChange={e=>setFilter(e.target.value)}>
        {([['all','Tümü','All'],['outer','Dış giyim','Outerwear'],['dress','Elbise','Dresses'],['shirt','Gömlek','Shirts'],['saved','Favoriler','Favourites']]).map(([key,tt,en])=><option key={key} value={key}>{tr?tt:en}</option>)}
      </select></div>
      <div className="atelier-grid">{visible.map(p=><article key={p.id}>
        <button className="atelier-photo" aria-expanded={detail===p.id} onClick={()=>{setDetail(detail===p.id?undefined:p.id);setSize('M');}}><img loading="lazy" src={'images/atelier/'+p.photo} alt={p.names[tr?0:1]}/></button>
        <div className="atelier-product"><h3><button onClick={()=>{setDetail(detail===p.id?undefined:p.id);setSize('M');}}>{p.names[tr?0:1]}</button></h3><span>{money(p.price)}</span><button aria-pressed={saved.includes(p.id)} aria-label={(tr?'Favori: ':'Favourite: ')+p.names[tr?0:1]} onClick={()=>setSaved(saved.includes(p.id)?saved.filter(id=>id!==p.id):[...saved,p.id])}>{saved.includes(p.id)?'♥':'♡'}</button></div>
        {detail===p.id && <div className="atelier-actions"><select aria-label={tr?'Beden':'Size'} value={size} onChange={e=>setSize(e.target.value)}>{['S','M','L'].map(s=><option key={s}>{s}</option>)}</select><button onClick={()=>{const key=p.id+':'+size;setCart(current => changeQuantity(current, key, 1));setOrdered(false);setCartOpen(true);}}>{tr?'Sepete ekle':'Add to bag'}</button></div>}
      </article>)}</div>{!visible.length && <p>{tr?'Ürün bulunamadı.':'No products found.'}</p>}
    </section>
  </section>;
}
