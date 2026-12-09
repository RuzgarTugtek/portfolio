import React from 'react';
import { Github, ExternalLink, Terminal } from 'lucide-react';
import { Lang, RouteView } from '../types/portfolio';

interface FooterProps {
  lang: Lang;
  navigate: (route: RouteView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, navigate }) => {
  return (
    <footer className="border-t border-slate-800/90 bg-[#050912] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 font-mono text-sm font-bold tracking-wider text-white">
              <Terminal className="h-4 w-4 text-blue-400" />
              RUZGAR DEV STUDIO
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400">
              {lang === 'tr'
                ? 'Yusuf Rüzgar Tuğtekin · Çukurova Üniversitesi Bilgisayar Mühendisliği 3. Sınıf. Tüm canlı demolar tarayıcı içi portföy prototipleridir.'
                : 'Yusuf Rüzgar Tuğtekin · 3rd-Year Computer Engineering at Çukurova University. All live demos are client-side portfolio prototypes.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('demo-restaurant')}
              className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              Demo 01: Aurelia & Oak
            </button>
            <button
              type="button"
              onClick={() => navigate('demo-automation')}
              className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              Demo 02: FlowForge Ops
            </button>
            <button
              type="button"
              onClick={() => navigate('demo-video')}
              className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              Demo 03: Kinetic Frame
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://www.r10.net/profil/ruzgar_ceng"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-600/15 px-3.5 py-2 font-mono text-xs font-semibold text-blue-300 transition hover:bg-blue-600/25"
            >
              R10: ruzgar_ceng
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/RuzgarTugtek"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 font-mono text-xs font-semibold text-slate-200 transition hover:border-slate-500"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
