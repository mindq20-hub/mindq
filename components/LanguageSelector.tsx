
import React, { useState } from 'react';
import { Language } from '../types';

interface LanguageSelectorProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
}

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: 'us' },
  { code: 'zh', name: '简体中文', flag: 'cn' },
  { code: 'hi', name: 'हिन्दी', flag: 'in' },
  { code: 'es', name: 'Español', flag: 'es' },
  { code: 'fr', name: 'Français', flag: 'fr' },
  { code: 'ar', name: 'العربية', flag: 'sa' },
  { code: 'bn', name: 'বাংলা', flag: 'bd' },
  { code: 'ru', name: 'Русский', flag: 'ru' },
  { code: 'pt', name: 'Português', flag: 'br' },
  { code: 'id', name: 'Bahasa Indonesia', flag: 'id' },
];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLang, onLangChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const active = languages.find(l => l.code === currentLang);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl glass border-white/10 hover:border-indigo-500/50 transition-all text-xs font-bold uppercase tracking-widest text-slate-400"
      >
        <img src={`https://flagcdn.com/w20/${active?.flag}.png`} alt={active?.name} className="w-4 h-3 object-cover rounded-sm" />
        <span className="hidden sm:inline">{active?.name}</span>
        <svg className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-0" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-48 py-2 glass border-white/10 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 z-10">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  onLangChange(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-white/5 transition-colors ${currentLang === lang.code ? 'text-indigo-400 font-bold' : 'text-slate-400'}`}
              >
                <img src={`https://flagcdn.com/w20/${lang.flag}.png`} alt={lang.name} className="w-4 h-3 object-cover rounded-sm" />
                <span className="text-xs">{lang.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
