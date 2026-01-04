
import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { UserStats, Language } from '../types';
import { UI_STRINGS } from '../translations';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Logo } from '../components/Logo';

interface LandingPageProps {
  onStart: () => void;
  onAdmin: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onScience: () => void;
  onHome: () => void;
  lang: Language;
  onLangChange: (lang: Language) => void;
}

const getFlagUrl = (country: string) => {
  const codes: Record<string, string> = {
    'Canadá': 'ca', 'Canada': 'ca',
    'Reino Unido': 'gb', 'UK': 'gb', 'United Kingdom': 'gb',
    'México': 'mx', 'Mexico': 'mx',
    'Brasil': 'br', 'Brazil': 'br',
    'Portugal': 'pt',
    'EUA': 'us', 'USA': 'us',
    'Angola': 'ao',
    'França': 'fr', 'France': 'fr',
    'Alemanha': 'de', 'Germany': 'de',
    'Itália': 'it', 'Italy': 'it',
    'Espanha': 'es', 'Spain': 'es',
    'Argentina': 'ar', 'India': 'in', 'Indonesia': 'id'
  };
  const code = codes[country] || 'un';
  return `https://flagcdn.com/w160/${code}.png`;
};

const RankingItem: React.FC<{ user: any, t: any }> = ({ user, t }) => (
  <div 
    className="flex items-center justify-between p-5 rounded-2xl bg-white/[0.03] border border-white/5 transition-all duration-500 hover:bg-white/[0.07] animate-question-enter"
  >
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/10 flex-shrink-0 shadow-lg shadow-indigo-500/10">
        <img 
          src={getFlagUrl(user.country)} 
          alt={user.country}
          className="w-full h-full object-cover scale-110"
          loading="lazy"
        />
      </div>
      <div className="flex flex-col">
        <span className="text-base font-bold text-slate-100">{user.name}</span>
        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">{t.rankingVerified}</span>
      </div>
    </div>
    <div className="flex flex-col items-end">
      <div className="text-indigo-400 font-black text-xl tracking-tighter">
        IQ {user.iqEstimate.toFixed(0)}
      </div>
      <div className="text-[9px] text-emerald-500 font-bold uppercase tracking-tight flex items-center gap-1">
        <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
        {t.rankingNow}
      </div>
    </div>
  </div>
);

const RecentResultsSection = ({ t }: { t: any }) => {
  const names = ['Roy William', 'Wilson Mia', 'Johnson Olivia', 'Martin James', 'Pérez María', 'Martínez Francisco', 'Wilson Emma', 'Gabriel Silva', 'Ana Santos', 'Jean Pierre', 'Klaus Schmidt', 'Elena Rossi'];
  const countries = ['Canadá', 'Reino Unido', 'México', 'Brasil', 'Portugal', 'França', 'Alemanha', 'Itália'];
  
  const generateFakeUser = (): any => ({
    id: Math.random().toString(36).substr(2, 9),
    name: names[Math.floor(Math.random() * names.length)],
    country: countries[Math.floor(Math.random() * countries.length)],
    iqEstimate: Math.floor(Math.random() * 60) + 85,
  });

  const [displayUsers, setDisplayUsers] = useState<any[]>([]);

  useEffect(() => {
    const initial = Array.from({ length: 8 }, () => generateFakeUser());
    setDisplayUsers(initial);
    const interval = setInterval(() => {
      setDisplayUsers(prev => [generateFakeUser(), ...prev.slice(0, 7)]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-4">
             <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
             {t.realTime}
          </div>
          <h2 className="text-4xl font-bold font-lexend text-white">{t.recentTitle}</h2>
          <div className="w-20 h-1 bg-indigo-500 mx-auto mt-4 rounded-full opacity-50" />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {displayUsers.map((user) => (
            <RankingItem key={user.id} user={user} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

const HeroCard = ({ title, icon, delay, children }: { title: string, icon: string, delay: string, children?: React.ReactNode }) => (
  <div className="glass p-6 rounded-3xl border-white/5 hover:border-indigo-500/40 transition-all duration-500 group relative overflow-hidden h-48" style={{ animationDelay: delay }}>
    <div className="relative z-10 flex justify-between items-start mb-4">
      <div className="text-xs font-bold uppercase tracking-widest text-slate-500">{title}</div>
      <div className="text-2xl group-hover:scale-125 transition-transform duration-500">{icon}</div>
    </div>
    <div className="h-full flex items-center justify-center relative z-10">{children}</div>
    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors" />
  </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ 
  onStart, onAdmin, onPrivacy, onTerms, onScience, onHome, lang, onLangChange 
}) => {
  const [visitorCount, setVisitorCount] = useState(226);
  const t = UI_STRINGS[lang];

  useEffect(() => {
    const timer = setInterval(() => {
      setVisitorCount(prev => prev + Math.floor(Math.random() * 2));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const scrollToReport = () => {
    document.getElementById('report')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-slate-950">
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-fuchsia-600/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <Navbar 
        lang={lang} 
        onLangChange={onLangChange} 
        onStart={onStart} 
        onAdmin={onAdmin} 
        onScience={onScience} 
        onHome={onHome}
        onReport={scrollToReport}
      />

      <header className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-32 lg:flex lg:items-center lg:gap-12 min-h-[80vh]">
        <div className="lg:w-1/2 text-center lg:text-left mb-16 lg:mb-0">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-8">
            <Logo className="w-5 h-5" />
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse ml-1" />
            {t.heroBadge}
          </div>
          <h1 className="text-5xl lg:text-7xl font-black font-lexend leading-[1.05] mb-10 text-white">
            {t.heroTitlePrefix}
            <br />
            <div className="relative inline-flex items-center justify-center h-16 lg:h-24 px-10 bg-gradient-to-r from-blue-300 via-white to-fuchsia-400 rounded-2xl mt-4 shadow-[0_0_60px_rgba(79,70,229,0.3)]">
              <span className="text-slate-900 font-black tracking-tighter">{t.heroTitleHighlight}</span>
            </div>
          </h1>
          <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            {t.heroDesc}
          </p>
          <div className="flex flex-col items-center lg:items-start gap-6">
            <Button size="lg" className="px-12 h-16 text-lg shadow-2xl shadow-indigo-600/20" onClick={onStart}>
              {t.btnStart}
            </Button>
          </div>
        </div>
        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
          <HeroCard title={t.categoryLogic} icon="🧩" delay="0s"><div className="w-20 h-20 bg-grid-animate rounded-xl animate-float-slow" /></HeroCard>
          <HeroCard title={t.categorySpatial} icon="📐" delay="0.1s"><div className="w-16 h-16 border-2 border-fuchsia-500/20 rounded-lg animate-spin-slow flex items-center justify-center"><div className="w-8 h-8 bg-fuchsia-500/40 rounded-sm rotate-45" /></div></HeroCard>
          <HeroCard title={t.categoryVerbal} icon="🗣️" delay="0.2s"><div className="flex gap-2">{[1,2,3].map(i => <div key={i} className="w-2 bg-indigo-500/30 rounded-full animate-pulse" style={{ height: `${20*i}px`, animationDelay: `${i*0.2}s` }} />)}</div></HeroCard>
          <HeroCard title={t.categoryMath} icon="🔢" delay="0.3s"><div className="relative w-20 h-20"><div className="absolute inset-0 border-2 border-dashed border-slate-700 rounded-full animate-spin-slow" /><div className="absolute inset-2 bg-indigo-600/20 rounded-full flex items-center justify-center font-bold text-xs text-white">∑</div></div></HeroCard>
        </div>
      </header>

      <div className="bg-indigo-600 py-4 relative z-20">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-3"><div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_#4ade80]" /><span className="text-[10px] font-black uppercase tracking-[0.2em]">{lang === 'ar' ? 'مباشر' : 'LIVE'}</span></div>
          <div className="text-sm font-bold tracking-tight"><span className="text-xl mr-2">{visitorCount}</span> {t.visitorCount}</div>
          <div className="hidden md:block text-[11px] font-black uppercase tracking-[0.1em] opacity-80">{t.accuracyRate}</div>
        </div>
      </div>

      <section id="science" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold font-lexend mb-6 text-white">{t.secScienceTitle}</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium">{t.secScienceDesc}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            { icon: "🔬", title: t.method1, desc: t.method1Desc },
            { icon: "⚙️", title: t.method2, desc: t.method2Desc },
            { icon: "🕒", title: t.method3, desc: t.method3Desc }
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group">
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-xl font-bold mb-4 text-white">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="report" className="py-24 px-6 bg-slate-900/40">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold font-lexend mb-8 leading-tight text-white">{t.reportTitle}</h2>
            <div className="space-y-6">
              {[
                { t: t.rep1, d: t.rep1Desc },
                { t: t.rep2, d: t.rep2Desc },
                { t: t.rep3, d: t.rep3Desc }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold shrink-0 mt-1">✓</div>
                  <div><h4 className="font-bold text-lg mb-1 text-white">{item.t}</h4><p className="text-slate-400 font-medium">{item.d}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 w-full glass rounded-[2.5rem] p-8 border-indigo-500/20 shadow-2xl relative">
            <div className="absolute top-0 right-0 p-8">
              <Logo className="w-12 h-12 absolute -top-4 -left-4 opacity-50" />
              <div className="text-indigo-500 font-black text-4xl animate-pulse">138</div>
              <div className="text-xs text-slate-500 uppercase font-bold tracking-widest text-right">IQ Score</div>
            </div>
            <div className="space-y-6 pt-12"><div className="h-4 bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 w-[85%]" /></div><div className="h-4 bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-fuchsia-500 w-[92%]" /></div><div className="h-4 bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 w-[78%]" /></div></div>
          </div>
        </div>
      </section>

      <DistributionSection t={t} />
      <RecentResultsSection t={t} />

      <Footer lang={lang} onPrivacy={onPrivacy} onTerms={onTerms} onScience={onScience} onHome={onHome} />
    </div>
  );
};

const DistributionSection = ({ t }: { t: any }) => (
  <section className="py-24 px-6"><div className="max-w-4xl mx-auto text-center"><h2 className="text-3xl font-bold mb-8 text-white font-lexend">{t.distTitle}</h2><div className="relative h-48 w-full mt-12 flex items-end gap-1 px-4">{[10, 20, 45, 80, 100, 80, 45, 20, 10].map((h, i) => (<div key={i} className={`flex-1 rounded-t-lg transition-all duration-1000 ${i === 4 ? 'bg-indigo-500 shadow-[0_0_30px_rgba(79,70,229,0.4)]' : 'bg-slate-800'}`} style={{ height: `${h}%` }}/>))}<div className="absolute inset-x-0 bottom-[-30px] flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-tighter"><span>70</span><span>100</span><span>130</span><span>145+</span></div></div><p className="mt-16 text-slate-400 font-medium">{t.distDesc}</p></div></section>
);

export default LandingPage;
