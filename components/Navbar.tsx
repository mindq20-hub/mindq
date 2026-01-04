
import React from 'react';
import { Button } from './Button';
import { Language } from '../types';
import { UI_STRINGS } from '../translations';
import { LanguageSelector } from './LanguageSelector';
import { Logo } from './Logo';

interface NavbarProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  onStart: () => void;
  onAdmin: () => void;
  onScience: () => void;
  onHome: () => void;
  onReport?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang, onLangChange, onStart, onAdmin, onScience, onHome, onReport
}) => {
  const t = UI_STRINGS[lang];

  return (
    <nav className="relative z-50 max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
      <button onClick={onHome} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <div className="relative group">
          <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full group-hover:bg-indigo-500/40 transition-colors" />
          <Logo className="w-14 h-14 relative z-10" />
        </div>
        <span className="text-2xl font-bold font-lexend tracking-tighter text-white">Mind<span className="text-indigo-500">Q</span></span>
      </button>
      <div className="flex items-center gap-4 lg:gap-8">
        <div className="hidden lg:flex gap-8 text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">
          <button onClick={onScience} className="hover:text-indigo-400 transition-colors">{t.navScience}</button>
          {onReport ? (
            <button onClick={onReport} className="hover:text-indigo-400 transition-colors">{t.navReport}</button>
          ) : (
            <button onClick={onHome} className="hover:text-indigo-400 transition-colors">{t.navReport}</button>
          )}

        </div>
        <LanguageSelector currentLang={lang} onLangChange={onLangChange} />
        <Button variant="primary" size="sm" className="px-6 py-2.5 rounded-full hidden sm:flex" onClick={onStart}>{t.btnStart}</Button>
      </div>
    </nav>
  );
};
