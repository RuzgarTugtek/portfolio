import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  MessageSquare,
  MonitorSmartphone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
  Play,
  Link2,
} from 'lucide-react';
import { Lang, RouteView } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { DEMO_SPECS } from '../data/demosData';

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
    preselectedService || t.services.items[0].title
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

  const serviceIcons = [
    MonitorSmartphone,
    Code2,
    Workflow,
    Cpu,
    Smartphone,
    Sparkles,
    ShieldCheck,
  ];

  const demoList = [DEMO_SPECS.restaurant, DEMO_SPECS.automation, DEMO_SPECS.video];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-[#060B16] py-16 sm:py-24">
        {/* Subtle Architectural Grid Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #1E293B 1px, transparent 1px), linear-gradient(to bottom, #1E293B 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Pitch */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-600/10 px-3.5 py-1.5 font-mono text-xs font-medium text-blue-300">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                {t.hero.eyebrow}
              </div>

              <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
                {t.hero.headline1}{' '}
                <span className="text-blue-400">{t.hero.headline2}</span>{' '}
                {t.hero.headline3}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {t.hero.subheadline}
              </p>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate('home', 'demos')}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition hover:bg-blue-500"
                >
                  <Play className="h-4 w-4 fill-current" />
                  {t.hero.ctaPrimary}
                </button>

                <button
                  type="button"
                  onClick={() => navigate('home', 'quote')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
                >
                  {t.hero.ctaSecondary}
                  <ArrowUpRight className="h-4 w-4 text-blue-400" />
                </button>
              </div>

              {/* Direct R10 & GitHub Identity Bar */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/90 pt-6">
                <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1222] px-3.5 py-2">
                  <span className="font-mono text-xs text-slate-400">{t.hero.r10Label}:</span>
                  <a
                    href="https://www.r10.net/profil/ruzgar_ceng"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-bold text-blue-400 hover:underline"
                  >
                    ruzgar_ceng
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyR10}
                    className="ml-1 inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-300 transition hover:border-blue-500/50 hover:text-white"
                    title={t.hero.copyR10}
                  >
                    {copiedR10 ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span className="text-emerald-300">{t.hero.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{t.hero.copyR10}</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href="https://github.com/RuzgarTugtek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1222] px-3.5 py-2 font-mono text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
                >
                  <Github className="h-4 w-4 text-slate-400" />
                  {t.hero.githubLabel}
                  <ExternalLink className="h-3 w-3 text-slate-500" />
                </a>
              </div>
            </div>

            {/* Right Studio Architecture Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-blue-400">
                    <Terminal className="h-4 w-4" />
                    {t.hero.archTitle}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {t.hero.archPoints.map((pt, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-800/90 bg-[#080E1B] p-3.5"
                    >
                      <div className="font-mono text-[11px] font-semibold tracking-wider text-blue-400">
                        0{idx + 1} // {pt.k}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{pt.v}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4 font-mono text-[11px] text-slate-400">
                  <span>Çukurova Üni. · Bilgisayar Müh.</span>
                  <span className="text-emerald-400">● Aktif Proje Kabulü</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE DEMOS SHOWCASE */}
      <section id="demos" className="border-b border-slate-800/80 bg-[#080E1B] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-blue-400">
              {t.demosSection.tag}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {t.demosSection.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.demosSection.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {demoList.map((demo) => (
              <article
                key={demo.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1222] p-6 transition hover:border-blue-500/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-blue-500/30 bg-blue-600/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-300">
                      {demo.badge[lang]}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white">{demo.title[lang]}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {demo.subtitle[lang]}
                  </p>

                  <div className="mt-5 rounded-xl border border-slate-800/90 bg-[#070C17] p-3.5">
                    <div className="font-mono text-[11px] font-semibold text-slate-400">
                      {t.demoWrapper.problemTitle}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {demo.problem[lang]}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {demo.tech.map((techItem) => (
                      <span
                        key={techItem}
                        className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-800 pt-4">
                  <div className="mb-3 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Link2 className="h-3.5 w-3.5 text-blue-400" />
                    <span>{t.demosSection.directUrlLabel}</span>
                    <a
                      href={demo.hashPath}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(demo.route);
                      }}
                      className="text-blue-400 hover:underline"
                    >
                      {demo.hashPath}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate(demo.route)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    {t.demosSection.launchBtn}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="border-b border-slate-800/80 bg-[#060B16] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-blue-400">
              {t.services.tag}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {t.services.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.services.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((srv, idx) => {
              const IconComponent = serviceIcons[idx % serviceIcons.length];
              return (
                <div
                  key={srv.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1222] p-6 transition hover:border-slate-700"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/10 text-blue-400">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{srv.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{srv.desc}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {srv.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedService(srv.title);
                        navigate('home', 'quote');
                      }}
                      className="text-xs font-semibold text-blue-400 hover:text-blue-300"
                    >
                      {lang === 'tr' ? 'Seç →' : 'Select →'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="stack" className="border-b border-slate-800/80 bg-[#080E1B] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold tracking-widest text-blue-400">
            {t.stack.tag}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {t.stack.title}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.stack.groups.map((grp) => (
              <div
                key={grp.name}
                className="rounded-2xl border border-slate-800 bg-[#0B1222] p-5"
              >
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-blue-400">
                  {grp.name}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {grp.items.map((tech) => (
                    <li key={tech} className="flex items-center gap-2 text-sm text-slate-200">
                      <Layers className="h-3.5 w-3.5 text-slate-500" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK PROCESS */}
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
                  {t.services.items.map((item) => (
                    <option key={item.title} value={item.title}>
                      {item.title}
                    </option>
                  ))}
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
