
import React from 'react';
import { Button } from '../components/Button';
import { UI_STRINGS } from '../translations';
import { Language } from '../types';
import { Logo } from '../components/Logo';

interface OnboardingPageProps {
  name: string;
  gender: string;
  country: string;
  onNameChange: (name: string) => void;
  onGenderChange: (gender: 'masculino' | 'feminino' | 'outro') => void;
  onCountryChange: (country: string) => void;
  onStartQuiz: () => void;
  lang: Language;
}

const OnboardingPage: React.FC<OnboardingPageProps> = ({ 
  name, gender, country, onNameChange, onGenderChange, onCountryChange, onStartQuiz, lang 
}) => {
  const t = UI_STRINGS[lang];
  const isFormValid = name.trim().length >= 2 && gender !== '' && country.trim().length >= 2;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-950">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-xl w-full glass rounded-[2.5rem] p-8 lg:p-12 border-white/5 shadow-2xl relative z-10 animate-question-enter">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <Logo className="w-20 h-20 drop-shadow-[0_0_15px_rgba(79,70,229,0.3)]" />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6 mx-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
            {t.onboardingTitle}
          </div>
          <h2 className="text-3xl font-bold font-lexend mb-3 text-white">{t.onboardingTitle}</h2>
          <p className="text-slate-400 text-sm font-medium leading-relaxed">{t.onboardingDesc}</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{t.onboardingName}</label>
            <input 
              type="text" value={name} onChange={(e) => onNameChange(e.target.value)}
              placeholder={t.onboardingNamePh}
              className="w-full bg-white/[0.03] border-2 border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all duration-300 font-medium"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{t.onboardingGender}</label>
              <div className="flex p-1 bg-white/5 rounded-2xl border border-white/5">
                <button onClick={() => onGenderChange('masculino')} className={`flex-1 py-3 rounded-xl transition-all duration-300 text-xs font-bold ${gender === 'masculino' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:text-slate-400'}`}>{t.onboardingMale}</button>
                <button onClick={() => onGenderChange('feminino')} className={`flex-1 py-3 rounded-xl transition-all duration-300 text-xs font-bold ${gender === 'feminino' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:text-slate-400'}`}>{t.onboardingFemale}</button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{t.onboardingCountry}</label>
              <input type="text" value={country} onChange={(e) => onCountryChange(e.target.value)} placeholder="..." className="w-full bg-white/[0.03] border-2 border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all duration-300 font-medium" />
            </div>
          </div>

          <div className="pt-6">
            <Button fullWidth size="lg" disabled={!isFormValid} onClick={onStartQuiz} className={`h-16 text-lg font-bold rounded-2xl ${isFormValid ? 'bg-indigo-600 shadow-xl shadow-indigo-600/30' : 'opacity-20 pointer-events-none'}`}>
              {t.onboardingStart}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
