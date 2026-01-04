
import React from 'react';
import { Language } from '../types';
import { UI_STRINGS } from '../translations';
import { Logo } from './Logo';

interface FooterProps {
  lang: Language;
  onPrivacy: () => void;
  onTerms: () => void;
  onScience: () => void;
  onHome: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  lang, onPrivacy, onTerms, onScience, onHome 
}) => {
  const t = UI_STRINGS[lang];

  return (
    <footer className="bg-slate-900 border-t border-white/5 pt-20 pb-12 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <button onClick={onHome} className="flex items-center gap-3 mb-6 hover:opacity-80 transition-opacity">
              <Logo className="w-10 h-10" />
              <span className="text-xl font-bold font-lexend text-white">MindQ</span>
            </button>
            <p className="text-slate-500 max-w-sm">{t.footerDesc}</p>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest text-slate-300 mb-6">{t.footerQuick}</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><button onClick={onHome} className="hover:text-white transition-colors text-left">Home</button></li>
              <li><button onClick={onScience} className="hover:text-white transition-colors text-left">{t.navScience}</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest text-slate-300 mb-6">{t.footerLegal}</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><button onClick={onPrivacy} className="hover:text-white transition-colors text-left">{t.privacyTitle}</button></li>
              <li><button onClick={onTerms} className="hover:text-white transition-colors text-left">{t.termsTitle}</button></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 text-center">
           <p className="text-xs text-slate-600 font-bold uppercase tracking-widest">© 2025 MindQ Global Psychometrics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
