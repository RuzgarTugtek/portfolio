import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Layers,
  Send,
  AlertTriangle,
  Link2,
  Check,
  Building2,
} from 'lucide-react';
import { DemoSpec, Lang, RouteView } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';

interface DemoWrapperProps {
  spec: DemoSpec;
  lang: Lang;
  navigate: (route: RouteView, sectionId?: string) => void;
  onRequestSimilar: (projectTitle: string) => void;
  children: React.ReactNode;
}

export const DemoWrapper: React.FC<DemoWrapperProps> = ({
  spec,
  lang,
  navigate,
  onRequestSimilar,
  children,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const t = TRANSLATIONS[lang].demoWrapper;

  const directUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}${spec.hashPath}`
      : spec.hashPath;

  const copyDirectUrl = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(directUrl).catch(() => {});
    }
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#060B16] pb-16">
      {/* Top Context & Navigation Strip */}
      <div className="border-b border-slate-800 bg-[#091020]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-500/60 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 text-blue-400" />
              {t.back}
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={copyDirectUrl}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-500"
                title={directUrl}
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">{spec.hashPath}</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5 text-blue-400" />
                    <span>{spec.hashPath}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onRequestSimilar(spec.title[lang])}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
              >
                <Send className="h-3.5 w-3.5" />
                {t.requestSimilar}
              </button>
            </div>
          </div>

          <div className="mt-5">
            <span className="inline-block rounded-md border border-blue-500/30 bg-blue-600/15 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-blue-300">
              {spec.badge[lang]}
            </span>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {spec.title[lang]}
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-300">{spec.subtitle[lang]}</p>
          </div>

          {/* Transparent Simulation Disclosure */}
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>{t.simulationNotice}</span>
          </div>

          {/* Client Value Matrix (4 Columns) */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-blue-400">
                <Layers className="h-3.5 w-3.5" />
                {t.problemTitle}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{spec.problem[lang]}</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-blue-400">
                <Building2 className="h-3.5 w-3.5" />
                {t.sectorsTitle}
              </div>
              <ul className="mt-2 space-y-1 text-xs text-slate-300">
                {spec.sectors.map((sec, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
                    <span>{sec[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-blue-400">
                <Cpu className="h-3.5 w-3.5" />
                {t.customTitle}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{spec.customization[lang]}</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-4">
              <div className="font-mono text-xs font-semibold text-blue-400">{t.techTitle}</div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {spec.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Interactive Demo Stage */}
      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </div>
  );
};
