
import React from 'react';
import { Button } from '../components/Button';
import { UI_STRINGS } from '../translations';
import { Language } from '../types';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface TermsPageProps {
  lang: Language;
  onBack: () => void;
  onLangChange: (lang: Language) => void;
  onStart: () => void;
  onAdmin: () => void;
  onScience: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

const TermsPage: React.FC<TermsPageProps> = ({ 
  lang, onBack, onLangChange, onStart, onAdmin, onScience, onPrivacy, onTerms 
}) => {
  const t = UI_STRINGS[lang];
  const content = t.termsIntro ? t : UI_STRINGS['en'];

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden selection:bg-fuchsia-500/30">
      <div className="fixed top-0 left-0 w-[600px] h-[600px] bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute inset-0 bg-grid-animate opacity-20 pointer-events-none" />

      <Navbar 
        lang={lang} 
        onLangChange={onLangChange} 
        onStart={onStart} 
        onAdmin={onAdmin} 
        onScience={onScience} 
        onHome={onBack} 
      />

      <div className="max-w-4xl mx-auto px-6 py-20 relative z-10">
        <div className="glass rounded-[3rem] border-white/10 p-10 lg:p-16 shadow-2xl animate-question-enter">
          <header className="mb-12 border-b border-white/5 pb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 animate-pulse" />
              Service Agreement
            </div>
            <h1 className="text-4xl lg:text-6xl font-black font-lexend text-white leading-[1.1] tracking-tight">
              {t.termsTitle}
            </h1>
          </header>

          <div className="space-y-12">
            <p className="text-xl text-slate-300 font-medium leading-relaxed">
              {content.termsIntro}
            </p>
            
            <div className="grid gap-10">
              <div className="group p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-fuchsia-500/30 transition-all duration-500">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-fuchsia-500/10 rounded-2xl flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">📜</div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-100 mb-3">{content.termsSec1Title}</h3>
                    <p className="text-slate-400 leading-relaxed text-lg">{content.termsSec1Content}</p>
                  </div>
                </div>
              </div>

              <div className="group p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-all duration-500">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">💳</div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-100 mb-3">{content.termsSec2Title}</h3>
                    <p className="text-slate-400 leading-relaxed text-lg">{content.termsSec2Content}</p>
                  </div>
                </div>
              </div>

              <div className="group p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 transition-all duration-500">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">⚖️</div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-100 mb-3">{content.termsSec3Title}</h3>
                    <p className="text-slate-400 leading-relaxed text-lg">{content.termsSec3Content}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer lang={lang} onPrivacy={onPrivacy} onTerms={onTerms} onScience={onScience} onHome={onBack} />
    </div>
  );
};

export default TermsPage;
