
import React from 'react';
import { Button } from '../components/Button';
import { UI_STRINGS } from '../translations';
import { Language } from '../types';
import { Logo } from '../components/Logo';

interface SuccessPageProps {
  onContinue: () => void;
  lang: Language;
}

const SuccessPage: React.FC<SuccessPageProps> = ({ onContinue, lang }) => {
  const t = UI_STRINGS[lang];
  return (

    <div className="min-h-screen bg-[#020617] relative overflow-hidden flex flex-col items-center justify-center p-6">
      {/* Background Effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[800px] h-[600px] bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute inset-0 bg-grid-animate opacity-20 pointer-events-none" />

      <div className="max-w-4xl w-full relative z-10">
        <div className="text-center mb-12 animate-question-enter">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-[0.2em] mb-8 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {t.successTitle}
          </div>

          <h1 className="text-5xl lg:text-7xl font-black font-lexend text-white leading-tight mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">MindQ</span>
            <span className="text-indigo-500">.ID</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
            {t.successDesc}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Chart Card */}
          <div className="glass rounded-[2.5rem] p-10 border-white/10 relative overflow-hidden group hover:border-indigo-500/30 transition-all duration-500">
            <div className="absolute top-0 right-0 p-6 opacity-50 text-[10px] font-black uppercase tracking-widest text-white">Cognitive Map</div>
            <div className="flex items-center justify-center h-64 mt-4 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border border-indigo-500/20 animate-spin-slow" />
                <div className="w-32 h-32 rounded-full border border-fuchsia-500/20 absolute animate-reverse-spin" />
              </div>
              <div className="text-center relative z-10">
                <div className="text-5xl font-black text-white mb-1">99.2%</div>
                <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Accuracy</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              {['Logic', 'Spatial', 'Math', 'Verbal'].map((label, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Card */}
          <div className="flex flex-col gap-6">
            <div className="glass flex-1 rounded-[2.5rem] p-8 border-white/10 flex items-center gap-6 hover:bg-white/[0.03] transition-colors">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-2xl">⚡</div>
              <div>
                <div className="text-3xl font-black text-white mb-1">Top 5%</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Global Percentile Estimate</div>
              </div>
            </div>
            <div className="glass flex-1 rounded-[2.5rem] p-8 border-white/10 flex items-center gap-6 hover:bg-white/[0.03] transition-colors">
              <div className="w-16 h-16 rounded-2xl bg-fuchsia-500/20 flex items-center justify-center text-2xl">🧠</div>
              <div>
                <div className="text-3xl font-black text-white mb-1">135+</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Potential IQ Range</div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button size="lg" className="px-12 py-6 text-xl shadow-[0_0_40px_rgba(79,70,229,0.4)] hover:shadow-[0_0_60px_rgba(79,70,229,0.6)] hover:scale-105 transition-all duration-300" onClick={onContinue}>
            {t.successResultBtn}
          </Button>
          <p className="mt-6 text-slate-500 text-xs font-bold uppercase tracking-widest opacity-60">
            {t.successPrelim} • ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
