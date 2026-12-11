import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Play,
} from 'lucide-react';
import { Lang, RouteView } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { DEMO_SPECS } from '../data/demosData';
import './studio.css';

const serviceOffers = [
              ['Kurumsal web sitesi', 'Business website', '1.500'],
              ['E-ticaret kurulumu', 'E-commerce setup', '4.500'],
              ['Python ve otomasyon', 'Python and automation', '750'],
              ['Web sitesi düzenleme', 'Website updates', '500'],
              ['Teknik destek', 'Technical support', '400'],
              ['Mobil uygulama prototipi', 'Mobile app prototype', '3.500'],
              ['Özel yazılım ve API entegrasyonu', 'Custom software and API integration', ''],
            ];

const projectShowcase = [
  { id:'restaurant', title:'Aurelia & Oak', service:0, fallback:'images/restaurant/interior.webp', value:['Misafirler menüyü görür, diyet filtrelerini kullanır ve masa talebi oluşturur.', 'Guests can browse the menu, filter dishes and build a table request.'] },
  { id:'shop', title:'Atelier Vey', service:1, fallback:'images/atelier/coat.webp', value:['Müşteri ürün seçip sipariş akışını dener. Mağaza ekibi stok, fiyat ve kampanyayı yönetir.', 'Customers can try checkout while the store team manages stock, prices and promotions.'] },
  { id:'automation', title:'FlowPilot', service:2, fallback:'', value:['İki ürün listesini karşılaştırın, farkları görün ve temiz veriyi dışa aktarın.', 'Compare two product lists, inspect changes and export cleaned data.'] },
  { id:'video', title:'Kinetic Frame', service:6, fallback:'', value:['Ürün reklamı, Shorts ve kurumsal tanıtımı oynatın. Sahneleri değiştirip videoyu dışa aktarın.', 'Play a product ad, Shorts clip or company film, then edit scenes and export.'] },
  { id:'appointments', title:'Takvim Studio', service:5, fallback:'', value:['Çakışan saatleri önleyin, müşteri ve randevuları tek ekranda düzenleyin.', 'Avoid overlapping slots and manage appointments and customers in one place.'] },
  { id:'company', title:'Saha Tesis', service:0, fallback:'images/company/campus.webp', value:['Hizmet kapsamını anlatın ve doğru bilgileri içeren teklif talepleri hazırlayın.', 'Explain your service scope and collect better-qualified quote requests.'] },
] as const;

interface PortfolioHomeProps {
  lang: Lang;
  navigate: (route: RouteView, sectionId?: string) => void;
  preselectedService?: string;
}

export const PortfolioHome: React.FC<PortfolioHomeProps> = ({
  lang,
  navigate,
  preselectedService,
}) => {
  const t = TRANSLATIONS[lang];

  const [selectedService, setSelectedService] = useState<string>(
    preselectedService || serviceOffers[0][lang === 'tr' ? 0 : 1]
  );
  const [selectedBudget, setSelectedBudget] = useState<string>(t.quote.budgets[1]);
  const [selectedTimeline, setSelectedTimeline] = useState<string>(t.quote.timelines[1]);
  const [selectedModules, setSelectedModules] = useState<string[]>([t.quote.modules[0]]);
  const [notes, setNotes] = useState<string>('');
  const [copiedBrief, setCopiedBrief] = useState<boolean>(false);
  const [copiedR10, setCopiedR10] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
    }
  }, [preselectedService]);

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((item) => item !== mod) : [...prev, mod]
    );
  };

  const handleCopyR10 = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('ruzgar_ceng').catch(() => {});
    }
    setCopiedR10(true);
    setTimeout(() => setCopiedR10(false), 2000);
  };

  const generatedBrief =
    lang === 'tr'
      ? `Merhaba Yusuf Rüzgar (R10: ruzgar_ceng),

RUZGAR DEV STUDIO portföyünüzü inceledim. Aşağıdaki kapsamda bir proje için görüşmek istiyorum:

• Hizmet / Proje Türü: ${selectedService}
• Tahmini Bütçe Aralığı: ${selectedBudget}
• Hedeflenen Teslim Süresi: ${selectedTimeline}
• Seçilen Modüller: ${selectedModules.length > 0 ? selectedModules.join(', ') : 'Belirtilmedi'}
• Proje Detayları: ${notes.trim() || 'Detayları mesajlaşma sırasında paylaşacağım.'}

Uygun olduğunuzda dönüş yapabilir misiniz?`
      : `Hello Yusuf Rüzgar (R10: ruzgar_ceng),

I reviewed your RUZGAR DEV STUDIO portfolio and would like to discuss a project with the following scope:

• Service / Project Type: ${selectedService}
• Estimated Budget Range: ${selectedBudget}
• Target Delivery Timeline: ${selectedTimeline}
• Selected Modules: ${selectedModules.length > 0 ? selectedModules.join(', ') : 'Not specified'}
• Project Details: ${notes.trim() || 'I will share full details during our chat.'}

Please let me know your availability.`;

  const handleCopyBrief = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(generatedBrief).catch(() => {});
    }
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2500);
  };

  const demoList = [DEMO_SPECS.restaurant, DEMO_SPECS.automation, DEMO_SPECS.video];

  return (
    <div>
      <section className="studio-hero">
        <div className="studio-shell studio-hero-layout">
          <div>
            <p className="studio-kicker">RUZGAR DEV STUDIO</p>
            <h1>{lang === 'tr' ? 'Satışı kolaylaştıran' : 'Web and automation'} <em>{lang === 'tr' ? 'web ve otomasyon.' : 'that make selling easier.'}</em></h1>
            <p className="studio-intro">{lang === 'tr'
              ? 'Müşteriniz telefondan sepeti tamamlasın, menünüzü bulsun veya randevu alsın. Üç kişilik ekibimizle önce bu akışı konuşur, kapsamı ve başlangıç fiyatını netleştiririz.'
              : 'Help customers check out, find your menu or book from their phone. Our three-person team agrees on the core workflow, scope and starting price with you first.'}</p>
            <div className="studio-actions">
              <button onClick={() => navigate('home', 'quote')}>{lang === 'tr' ? 'Proje talebi oluştur' : 'Create a project brief'} <ArrowUpRight size={18} /></button>
              <a href="https://www.r10.net/profil/ruzgar_ceng" target="_blank" rel="noreferrer">{lang === 'tr' ? 'R10 üzerinden ulaşın' : 'Contact us on R10'} <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <a className="studio-feature" href="#/demos/restaurant">
            <img src={'images/restaurant/interior.webp'} alt={lang === 'tr' ? 'Loş ışıklı restoran salonu' : 'A warmly lit dining room'} />
            <span>Aurelia &amp; Oak <ArrowUpRight size={22} /></span>
          </a>
        </div>
      </section>
      <section id="demos" className="studio-work">
        <div className="studio-shell">
          <p className="studio-kicker">{lang === 'tr' ? 'İnteraktif portföy demoları' : 'Interactive portfolio demos'}</p>
          <h2>{lang === 'tr' ? 'İşi çalışırken görün.' : 'See the work in action.'}</h2>
          <p className="studio-intro">{lang === 'tr' ? 'Kurgusal markalar için hazırlanmış, tarayıcıda deneyebileceğiniz örnekler.' : 'Hands-on browser demos built for fictional brands.'}</p>
          <div className="studio-projects studio-case-grid">
            {projectShowcase.map((project) => {
              const [tr, en, price] = serviceOffers[project.service];
              return <article key={project.id} className="studio-case">
                <a className={'studio-project-visual studio-project-' + project.id} href={'#/demos/' + project.id} aria-label={project.title}>
                  <img loading="lazy" src={'images/previews/' + project.id + '.webp'} alt="" onError={event => {
                    const img = event.currentTarget;
                    if (project.fallback && !img.dataset.fallback) {
                      img.dataset.fallback = 'true';
                      img.src = project.fallback;
                    } else {
                      img.hidden = true;
                    }
                  }} />
                  <span aria-hidden="true">{project.title}</span>
                </a>
                <div className="studio-case-details">
                  <h3>{project.title}</h3>
                  <p>{project.value[lang === 'tr' ? 0 : 1]}</p>
                  <strong>{price ? (lang === 'tr' ? price + ' TL’den başlayan' : 'From ' + price.replace('.', ',') + ' TRY') : lang === 'tr' ? 'Projeye özel teklif' : 'Custom quote'}</strong>
                  <div className="studio-case-actions">
                    <a href={'#/demos/' + project.id}>{lang === 'tr' ? 'Demoyu aç' : 'Open demo'} <ArrowUpRight size={16} /></a>
                    <button onClick={() => {
                      setSelectedService(lang === 'tr' ? tr : en);
                      setNotes(lang === 'tr' ? project.title + ' demosuna benzer bir proje ile ilgileniyorum.' : 'I’m interested in a project like the ' + project.title + ' demo.');
                      navigate('home', 'quote');
                    }}>{lang === 'tr' ? 'Benzer proje iste' : 'Request a similar project'}</button>
                  </div>
                </div>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section id="services" className="studio-faq studio-services">
        <div className="studio-shell">
          <h2>{lang === 'tr' ? 'Hizmetler ve fiyatlar' : 'Services and pricing'}</h2>
          <ul>
            {serviceOffers.map(([tr, en, price]) => {
              const title = lang === 'tr' ? tr : en;
              return <li key={tr}><button onClick={() => { setSelectedService(title); navigate('home', 'quote'); }}>
                <span>{title}</span><strong>{price ? (lang === 'tr' ? price + ' TL’den' : 'From ' + price.replace('.', ',') + ' TRY') : lang === 'tr' ? 'Projeye özel' : 'Custom quote'}</strong><ArrowUpRight size={18} />
              </button></li>;
            })}
          </ul>
          <p>{lang === 'tr' ? 'Alan adı, hosting, lisans ve ücretli API maliyetleri ayrıca değerlendirilir.' : 'Domain, hosting, licence and paid API costs are scoped separately.'}</p>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="stack" className="studio-faq studio-proof">
        <div className="studio-shell">
          <h2>{lang === 'tr' ? 'Teslim alacağınız işi baştan bilin.' : 'Know what you’ll receive.'}</h2>
          <dl>{(lang === 'tr' ? [
            ['Teklifte net kapsam', 'Önce hedefi, teslimleri ve dış hizmet giderlerini yazılı olarak belirleriz.'],
            ['Ara teslimde çalışan akış', 'Müşterinizin kullanacağı temel adımları teslimden önce demoda deneyebilirsiniz.'],
            ['Üç kişilik ekip, ortak kontrol', 'Yayın öncesi kodu ekip içinde inceler, üzerinde anlaştığımız akışları test ederiz.']
          ] : [
            ['A written scope', 'We agree on the goal, deliverables and third-party costs before starting.'],
            ['A working preview', 'Try the customer workflows before the final handoff.'],
            ['Three engineers, shared review', 'We review the code and test the agreed workflows before release.']
          ]).map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>
        </div>
      </section>
      <section id="process" className="border-b border-slate-800/80 bg-[#060B16] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold tracking-widest text-blue-400">
            {t.process.tag}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {t.process.title}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6"
              >
                <div className="font-mono text-2xl font-extrabold text-blue-400">{step.num}</div>
                <h3 className="mt-3 text-base font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="border-b border-slate-800/80 bg-[#080E1B] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold tracking-widest text-blue-400">
                {t.about.tag}
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {t.about.title}
              </h2>
              <p className="mt-1 font-mono text-xs text-blue-300">{t.about.role}</p>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.about.bio1}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.about.bio2}
              </p>

              <div className="mt-6 rounded-xl border border-slate-700/80 bg-[#0B1222] p-4 text-xs leading-relaxed text-slate-300">
                {t.about.honestyNote}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-blue-500/30 bg-[#0B1222] p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-blue-400">
                  <MessageSquare className="h-4 w-4" />
                  R10.NET & GITHUB
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">{t.about.r10CardTitle}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{t.about.r10CardDesc}</p>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#070C17] px-4 py-3">
                    <div>
                      <div className="text-[11px] text-slate-400">R10.net Kullanıcı Adı</div>
                      <div className="font-mono text-sm font-bold text-white">ruzgar_ceng</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyR10}
                        className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-blue-500/60"
                      >
                        {copiedR10 ? t.hero.copied : t.hero.copyR10}
                      </button>
                      <a
                        href="https://www.r10.net/profil/ruzgar_ceng"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-500"
                        title="R10.net Profili"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  <a
                    href="https://github.com/RuzgarTugtek"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#070C17] px-4 py-3 transition hover:border-slate-600"
                  >
                    <div>
                      <div className="text-[11px] text-slate-400">GitHub Açık Kaynak Profili</div>
                      <div className="font-mono text-sm font-bold text-white">
                        github.com/RuzgarTugtek
                      </div>
                    </div>
                    <Github className="h-5 w-5 text-slate-300" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE QUOTE BRIEF BUILDER */}
      <section className="studio-faq">
        <div className="studio-shell">
          <h2>{lang === 'tr' ? 'Sık sorulanlar' : 'Frequently asked questions'}</h2>
          {(lang === 'tr' ? [
            ['Başlangıç fiyatına neler dahil?', 'İş kapsamı teklif sırasında netleşir. Alan adı, hosting, lisans ve ücretli API giderleri ayrıca değerlendirilir.'],
            ['Teslimden önce ne yapıyorsunuz?', 'Ekip içinde kod incelemesi yapıyor, üzerinde anlaşılan temel akışları teslimden önce test ediyoruz.'],
            ['Demolar gerçek müşteri projeleri mi?', 'Bu sayfadaki örnekler kurgusal demolar. Talepleri R10 üzerinden görüşüyoruz.']
          ] : [
            ['What does the starting price include?', 'We agree on scope in the quote. Domains, hosting, licences and paid APIs are priced separately.'],
            ['What happens before handoff?', 'Our team reviews the code and tests the agreed core workflows before delivery.'],
            ['Are these client projects?', 'The examples on this page are fictional portfolio demos. We discuss project requests on R10.']
          ]).map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>

      <section id="quote" className="bg-[#060B16] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-blue-400">
              {t.quote.tag}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {t.quote.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{t.quote.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form Controls */}
            <div className="space-y-6 rounded-2xl border border-slate-800 bg-[#0B1222] p-6 lg:col-span-7">
              <div>
                <label className="block font-mono text-xs font-semibold text-slate-300">
                  {t.quote.serviceLabel}
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-[#070C17] px-4 py-3 text-sm text-white focus:border-blue-500 focus:outline-none"
                >
                  {serviceOffers.map(([tr, en]) => { const title = lang === 'tr' ? tr : en; return <option key={tr} value={title}>{title}</option>; })}
                  {demoList.map((demo) => (
                    <option key={demo.id} value={demo.title[lang]}>
                      {demo.title[lang]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget Selection with Requested TL Ranges */}
              <div>
                <label className="block font-mono text-xs font-semibold text-slate-300">
                  {t.quote.budgetLabel}
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                  {t.quote.budgets.map((budget) => (
                    <button
                      key={budget}
                      type="button"
                      onClick={() => setSelectedBudget(budget)}
                      className={`rounded-xl border px-3 py-2.5 text-left font-mono text-xs font-medium transition ${
                        selectedBudget === budget
                          ? 'border-blue-500 bg-blue-600/20 text-white'
                          : 'border-slate-800 bg-[#070C17] text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {budget}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <label className="block font-mono text-xs font-semibold text-slate-300">
                  {t.quote.timelineLabel}
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {t.quote.timelines.map((tl) => (
                    <button
                      key={tl}
                      type="button"
                      onClick={() => setSelectedTimeline(tl)}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                        selectedTimeline === tl
                          ? 'border-blue-500 bg-blue-600/20 text-white'
                          : 'border-slate-800 bg-[#070C17] text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {tl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Modules */}
              <div>
                <label className="block font-mono text-xs font-semibold text-slate-300">
                  {t.quote.modulesLabel}
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {t.quote.modules.map((mod) => {
                    const active = selectedModules.includes(mod);
                    return (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => toggleModule(mod)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition ${
                          active
                            ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                            : 'border-slate-800 bg-[#070C17] text-slate-400 hover:border-slate-600'
                        }`}
                      >
                        <Check className={`h-3 w-3 ${active ? 'opacity-100' : 'opacity-30'}`} />
                        {mod}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block font-mono text-xs font-semibold text-slate-300">
                  {t.quote.notesLabel}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.quote.notesPlaceholder}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-[#070C17] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Copyable Output Box */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1222] p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-blue-400">
                    {t.quote.previewTitle}
                  </span>
                </div>

                <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-slate-800 bg-[#060B16] p-4 font-mono text-xs leading-relaxed text-slate-200">
                  {generatedBrief}
                </pre>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="h-4 w-4" />
                      {t.quote.copiedBtn}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      {t.quote.copyBtn}
                    </>
                  )}
                </button>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href="https://www.r10.net/profil/ruzgar_ceng"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 transition hover:border-blue-500/60 hover:text-white"
                  >
                    {t.quote.openR10Btn}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href="https://github.com/RuzgarTugtek"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    {t.quote.openGithubBtn}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
