import React, { useState } from 'react';
import { Menu, X, Terminal, ArrowLeft, ExternalLink, Globe } from 'lucide-react';
import { Lang, RouteView } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  currentRoute: RouteView;
  navigate: (route: RouteView, sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, currentRoute, navigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  const handleNavClick = (route: RouteView, sectionId?: string) => {
    setMobileOpen(false);
    navigate(route, sectionId);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/90 bg-[#060B16]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/40 bg-blue-600/15 text-blue-400 transition group-hover:border-blue-400 group-hover:bg-blue-600/25">
            <Terminal className="h-4 w-4" />
          </div>
          <div>
            <div className="font-mono text-sm font-bold tracking-wider text-white">RUZGAR DEV STUDIO</div>
            <div className="text-[11px] text-slate-400">Yusuf Rüzgar Tuğtekin</div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {currentRoute === 'home' ? (
            <>
              <button
                type="button"
                onClick={() => handleNavClick('home', 'services')}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                {t.services}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('home', 'demos')}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                {t.demos}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('home', 'stack')}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                {t.stack}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('home', 'process')}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                {t.process}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('home', 'about')}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                {t.about}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-1.5 text-sm font-medium text-slate-200 transition hover:border-blue-500/60 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 text-blue-400" />
              {t.backHome}
            </button>
          )}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://www.r10.net/profil/ruzgar_ceng"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/90 bg-slate-900/80 px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition hover:border-blue-500/60 hover:text-blue-300"
            title="R10.net: ruzgar_ceng"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            R10: ruzgar_ceng
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>

          <button
            type="button"
            onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-200 transition hover:border-slate-500"
            aria-label="Dil Değiştir / Switch Language"
          >
            <Globe className="h-3.5 w-3.5 text-blue-400" />
            {lang === 'tr' ? 'TR / EN' : 'EN / TR'}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('home', 'quote')}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            {t.quote}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-200"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-200"
            aria-label="Menü"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#080F1E] px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-2.5">
            {currentRoute === 'home' ? (
              <>
                <button
                  type="button"
                  onClick={() => handleNavClick('home', 'services')}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/70"
                >
                  {t.services}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('home', 'demos')}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/70"
                >
                  {t.demos}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('home', 'stack')}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/70"
                >
                  {t.stack}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('home', 'process')}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/70"
                >
                  {t.process}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('home', 'about')}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/70"
                >
                  {t.about}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className="flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-left text-sm font-medium text-blue-300"
              >
                <ArrowLeft className="h-4 w-4" />
                {t.backHome}
              </button>
            )}

            <div className="border-t border-slate-800 pt-2.5">
              <a
                href="https://www.r10.net/profil/ruzgar_ceng"
                target="_blank"
                rel="noopener noreferrer"
                className="mb-2 flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-200"
              >
                <span>R10.net Profil: ruzgar_ceng</span>
                <ExternalLink className="h-3.5 w-3.5 text-blue-400" />
              </a>
              <button
                type="button"
                onClick={() => handleNavClick('home', 'quote')}
                className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                {t.quote}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
