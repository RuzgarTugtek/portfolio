import { useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowUpRight, Link2 } from 'lucide-react';
import type { DemoSpec, Lang, RouteView } from '../types/portfolio';

interface DemoWrapperProps {
  spec: DemoSpec;
  lang: Lang;
  navigate: (route: RouteView, sectionId?: string) => void;
  onRequestSimilar: (projectTitle: string) => void;
  children: ReactNode;
}

export function DemoWrapper({ spec, lang, navigate, onRequestSimilar, children }: DemoWrapperProps) {
  const tr = lang === 'tr';
  const [copyStatus, setCopyStatus] = useState('');
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(new URL(spec.hashPath, window.location.href).href);
      setCopyStatus(tr ? 'Bağlantı kopyalandı.' : 'Link copied.');
    } catch {
      setCopyStatus(tr ? 'Bağlantıyı adres çubuğundan kopyalayabilirsiniz.' : 'You can copy the link from the address bar.');
    }
  }
  return (
    <div className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1 text-sm text-slate-300">
        <button type="button" className="inline-flex min-h-11 items-center gap-2" onClick={() => navigate('home')}>
          <ArrowLeft size={16} /> {tr ? 'Portföye dön' : 'Back to portfolio'}
        </button>
        <div className="flex flex-wrap items-center gap-x-4">
          <button type="button" className="inline-flex min-h-11 items-center gap-2" onClick={copyLink}>
            <Link2 size={16} /> {tr ? 'Bağlantıyı kopyala' : 'Copy link'}
          </button>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 text-white" onClick={() => onRequestSimilar(spec.title[lang])}>
            {tr ? 'Benzer proje iste' : 'Request a similar project'} <ArrowUpRight size={16} />
          </button>
        </div>
        {copyStatus && <p role="status" className="basis-full text-xs">{copyStatus}</p>}
      </header>
      {children}
      <section className="mt-7 border-t border-slate-800 pt-5 text-slate-300">
        <h2 className="text-lg font-semibold text-white">{spec.title[lang]}</h2>
        <p className="mt-2 max-w-2xl text-sm">{spec.subtitle[lang]}</p>
      </section>
    </div>
  );
}
