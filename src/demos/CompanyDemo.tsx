import { useState, type FormEvent } from 'react';
import { ArrowDownRight, ArrowRight, Building2, Check, ClipboardCopy, Sparkles, UsersRound, Wrench } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import './company.css';

const services = [
  { id: 'staffing', Icon: UsersRound, title: ['Personel desteği', 'On-site staffing'], intro: ['Karşılama, saha ve idari destek ekipleri.', 'Reception, site and administrative support teams.'], detail: ['Vardiya planı, görev tanımı ve izin dönemleri önceden netleşir. Ekip sorumlusu sahadaki ihtiyaçları işletmenizin yetkilisiyle takip eder.', 'Shift coverage, responsibilities and leave cover are agreed up front. A team lead coordinates site needs with your point of contact.'] },
  { id: 'cleaning', Icon: Sparkles, title: ['Profesyonel temizlik', 'Contract cleaning'], intro: ['Ofisler ve ortak alanlar için düzenli temizlik.', 'Scheduled cleaning for offices and shared spaces.'], detail: ['Alanları ve kullanım yoğunluğunu birlikte belirleriz. Günlük ve periyodik işler için ayrı kontrol listeleri hazırlanır.', 'We map the site and its usage with you. Daily and scheduled deep-clean tasks get separate checklists.'] },
  { id: 'maintenance', Icon: Wrench, title: ['Teknik bakım', 'Planned maintenance'], intro: ['Planlı kontroller, arıza takibi ve küçük onarımlar.', 'Preventive checks, issue tracking and minor repairs.'], detail: ['Bakım noktaları ve kontrol sıklığı listelenir. Uzmanlık gerektiren işler, işletmenizin onayına sunulan ayrı bir kapsam olarak ele alınır.', 'We document maintenance points and inspection intervals. Specialist work is scoped separately for your approval.'] },
] as const;

export function CompanyDemo({ lang }: { lang: Lang }) {
  const tr = lang === 'tr';
  const i = tr ? 0 : 1;
  const [active, setActive] = useState<number | null>(0);
  const [service, setService] = useState<string>(services[0].id);
  const [summary, setSummary] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({ block: 'start' });

  function quote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const title = services.find(option => option.id === service)?.title[i] ?? '';
    const details = String(fields.get('details') ?? '').trim();
    setSummary(tr
      ? [title, `İşletme: ${fields.get('business')}`, `Şehir: ${fields.get('city')}`, `İletişim: ${fields.get('email')}`, details].filter(Boolean).join('\n')
      : [title, `Business: ${fields.get('business')}`, `City: ${fields.get('city')}`, `Contact: ${fields.get('email')}`, details].filter(Boolean).join('\n'));
    setCopyStatus('');
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus(tr ? 'Taslak kopyalandı.' : 'Draft copied.');
    } catch {
      setCopyStatus(tr ? 'Metni seçerek kopyalayabilirsiniz.' : 'Select the text to copy it.');
    }
  }

  return <section className="facility" aria-label="Saha Tesis">
    <header className="facility-nav facility-shell">
      <div className="facility-brand"><Building2 aria-hidden="true" size={24} /><span>Saha Tesis</span></div>
      <nav aria-label={tr ? 'Saha Tesis menüsü' : 'Saha Tesis navigation'}>
        <button type="button" onClick={() => scroll('facility-services')}>{tr ? 'Hizmetler' : 'Services'}</button>
        <button type="button" onClick={() => scroll('facility-contact')}>{tr ? 'İletişim' : 'Contact'}</button>
        <button className="facility-button" type="button" onClick={() => scroll('facility-quote')}>{tr ? 'Teklif alın' : 'Get a quote'} <ArrowRight size={16} aria-hidden="true" /></button>
      </nav>
    </header>

    <div className="facility-hero">
      <div className="facility-hero-copy">
        <p className="facility-caption">{tr ? 'Tesis yönetimi ve saha desteği' : 'Facilities and on-site support'}</p>
        <h1>{tr ? 'İş yeriniz her güne hazır.' : 'A workplace ready for every day.'}</h1>
        <p>{tr ? 'Personel, temizlik ve teknik bakımı işletmenizin çalışma düzenine göre planlayın.' : 'Plan staffing, cleaning and maintenance around the way your business works.'}</p>
        <button className="facility-button" type="button" onClick={() => scroll('facility-services')}>{tr ? 'Hizmetleri inceleyin' : 'Explore services'} <ArrowDownRight size={18} aria-hidden="true" /></button>
        <small>{tr ? 'Kurgusal işletme · Portföy demosu' : 'Fictional business · Portfolio demo'}</small>
      </div>
      <img src="images/company/campus.webp" alt={tr ? 'Modern bir iş merkezinin cam cephesi' : 'Glass façade of a modern office complex'} />
    </div>

    <section className="facility-shell facility-section" id="facility-services">
      <h2>{tr ? 'Sahanızın ihtiyacına göre.' : 'Support that fits your site.'}</h2>
      <div className="facility-services">
        {services.map(({ id, Icon, title, intro, detail }, n) => <article key={id} className="facility-service">
          <Icon aria-hidden="true" size={28} />
          <div>
            <h3><button type="button" aria-expanded={active === n} aria-controls={'facility-detail-' + id} onClick={() => setActive(active === n ? null : n)}>{title[i]} <ArrowDownRight size={19} aria-hidden="true" /></button></h3>
            <p>{intro[i]}</p>
            <div id={'facility-detail-' + id} hidden={active !== n}>
              <p>{detail[i]}</p>
              <button type="button" className="facility-link" onClick={() => { setService(id); scroll('facility-quote'); }}>{tr ? 'Bu hizmet için teklif oluştur' : 'Create a quote for this service'} <ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          </div>
        </article>)}
      </div>
    </section>

    <section className="facility-quote" id="facility-quote">
      <div className="facility-shell facility-quote-grid">
        <div><h2>{tr ? 'İhtiyacınızı birlikte netleştirelim.' : 'Tell us what your site needs.'}</h2>
          <p>{tr ? 'Hizmeti ve işletme bilgilerini seçerek bir teklif talebi taslağı oluşturun. Bu demo formu bilgileri göndermez.' : 'Choose a service and enter business details to create a quote request draft. The demo form does not submit your information.'}</p><img className="facility-planning" src="images/company/planning.webp" alt={tr ? 'Toplantı masasında saha planlaması yapan ekip' : 'Team planning site operations around a meeting table'} loading="lazy" width={800} height={533} /></div>
        <form onSubmit={quote}>
          <label>{tr ? 'Hizmet' : 'Service'}<select value={service} onChange={event => setService(event.target.value)}>{services.map(item => <option key={item.id} value={item.id}>{item.title[i]}</option>)}</select></label>
          <label>{tr ? 'İşletme adı' : 'Business name'}<input name="business" required maxLength={120} autoComplete="organization" /></label>
          <div className="facility-fields">
            <label>{tr ? 'Şehir' : 'City'}<input name="city" required maxLength={80} autoComplete="address-level2" /></label>
            <label>{tr ? 'İş e-postası' : 'Work email'}<input name="email" required type="email" autoComplete="email" /></label>
          </div>
          <label>{tr ? 'Saha ve çalışma düzeni' : 'Site and working pattern'}<textarea name="details" rows={3} maxLength={800} placeholder={tr ? 'Örnek: 2 kat, hafta içi akşam vardiyası' : 'Example: 2 floors, weekday evening shifts'} /></label>
          <button className="facility-button" type="submit">{tr ? 'Talep taslağı oluştur' : 'Create request draft'} <ArrowRight size={17} aria-hidden="true" /></button>
          {summary && <div className="facility-result">
            <label>{tr ? 'Teklif talebi taslağı' : 'Quote request draft'}<textarea value={summary} readOnly rows={6} /></label>
            <button className="facility-link" type="button" onClick={copy}>{copyStatus === (tr ? 'Taslak kopyalandı.' : 'Draft copied.') ? <Check size={16} /> : <ClipboardCopy size={16} />}{tr ? 'Kopyala' : 'Copy'}</button>
          </div>}
          <p role="status" className="facility-status">{copyStatus || (summary ? (tr ? 'Taslağınız hazır.' : 'Your draft is ready.') : '')}</p>
        </form>
      </div>
    </section>

    <footer className="facility-shell facility-contact" id="facility-contact">
      <div><h2>{tr ? 'İletişim' : 'Contact'}</h2><p>{tr ? 'Hizmet, saha bilgisi ve çalışma düzenini teklif formunda paylaşabilirsiniz.' : 'Use the quote form to describe the service, site and working pattern.'}</p></div>
      <div><p>{tr ? 'Örnek çalışma saatleri · Hafta içi 09.00–18.00' : 'Sample office hours · Weekdays 09:00–18:00'}</p><button className="facility-link" type="button" onClick={() => scroll('facility-quote')}>{tr ? 'Teklif formuna dön' : 'Return to quote form'} <ArrowRight size={16} aria-hidden="true" /></button></div>
    </footer>
  </section>;
}
