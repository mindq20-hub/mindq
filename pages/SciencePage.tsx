
import React from 'react';
import { Button } from '../components/Button';
import { UI_STRINGS } from '../translations';
import { Language } from '../types';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface SciencePageProps {
  lang: Language;
  onBack: () => void;
  onLangChange: (lang: Language) => void;
  onStart: () => void;
  onAdmin: () => void;
  onScience: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

const SciencePage: React.FC<SciencePageProps> = ({ 
  lang, onBack, onLangChange, onStart, onAdmin, onScience, onPrivacy, onTerms 
}) => {
  const t = UI_STRINGS[lang];
  const content = t.scienceIntro ? t : UI_STRINGS['en'];

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden selection:bg-indigo-500/30">
      <div className="fixed top-[-10%] right-[-10%] w-[800px] h-[800px] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-emerald-600/5 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute inset-0 bg-grid-animate opacity-10 pointer-events-none" />

      <Navbar 
        lang={lang} 
        onLangChange={onLangChange} 
        onStart={onStart} 
        onAdmin={onAdmin} 
        onScience={onScience} 
        onHome={onBack} 
      />

      <div className="max-w-5xl mx-auto px-6 py-20 relative z-10">
        <div className="glass rounded-[3.5rem] p-10 lg:p-20 border-white/10 shadow-[0_0_80px_rgba(79,70,229,0.1)] relative overflow-hidden animate-question-enter">
          <div className="relative z-10">
            <header className="mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Advanced Psychometrics
              </div>
              <h1 className="text-5xl lg:text-7xl font-black font-lexend mb-10 text-white tracking-tight leading-[1.05]">
                {t.scienceTitle}
              </h1>
              <p className="text-2xl text-slate-300 font-medium leading-relaxed max-w-3xl border-l-4 border-indigo-600 pl-8 py-4 bg-indigo-600/[0.02]">
                {content.scienceIntro}
              </p>
            </header>
            
            <div className="grid md:grid-cols-2 gap-10 mb-16">
              <div className="group p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-indigo-500/40 transition-all duration-500 hover:bg-white/[0.04]">
                <div className="w-16 h-16 bg-indigo-500/10 rounded-3xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform">🔬</div>
                <h3 className="text-3xl font-bold text-slate-100 mb-6">{content.scienceSec1Title}</h3>
                <p className="text-slate-400 text-lg leading-relaxed font-medium">{content.scienceSec1Content}</p>
              </div>

              <div className="group p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-fuchsia-500/40 transition-all duration-500 hover:bg-white/[0.04]">
                <div className="w-16 h-16 bg-fuchsia-500/10 rounded-3xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:-rotate-6 transition-transform">🧩</div>
                <h3 className="text-3xl font-bold text-slate-100 mb-6">{content.scienceSec2Title}</h3>
                <p className="text-slate-400 text-lg leading-relaxed font-medium">{content.scienceSec2Content}</p>
              </div>
            </div>

            <div className="relative p-12 rounded-[3rem] bg-indigo-600/5 border border-indigo-500/20 overflow-hidden group">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
                <div className="text-[120px] font-black font-lexend text-indigo-500">QI</div>
              </div>
              <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center">
                <div className="w-24 h-24 bg-emerald-500/10 rounded-[2rem] flex items-center justify-center text-5xl shrink-0 animate-pulse">🕒</div>
                <div>
                  <h3 className="text-3xl font-bold text-slate-100 mb-6">{content.scienceSec3Title}</h3>
                  <p className="text-slate-400 text-lg leading-relaxed max-w-2xl font-medium">{content.scienceSec3Content}</p>
                </div>
              </div>
            </div>

            <div className="mt-20 text-center pt-16 border-t border-white/5">
              <div className="inline-block relative">
                <div className="absolute inset-0 bg-indigo-600/20 blur-[50px] rounded-full" />
                <div className="relative z-10">
                  <p className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] mb-6">Taxa de Precisão Verificada</p>
                  <div className="text-7xl lg:text-9xl font-black text-white font-lexend tracking-tighter drop-shadow-2xl">
                    99.2<span className="text-indigo-500">%</span>
                  </div>
                  <p className="text-[10px] text-slate-600 mt-8 uppercase font-bold tracking-widest">
                    MindQ Psychometric Research Division • Global Assessment Standard 2025
                  </p>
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

export default SciencePage;
