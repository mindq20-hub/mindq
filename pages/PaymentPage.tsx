import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { UI_STRINGS } from '../translations';
import { Language } from '../types';
import { Logo } from '../components/Logo';
import { StripeModal } from '../components/StripeModal';

interface PaymentPageProps {
  onSuccess: () => void;
  lang: Language;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ onSuccess, lang }) => {
  const t = UI_STRINGS[lang];
  const [timeLeft, setTimeLeft] = useState(240);
  const [isExtended, setIsExtended] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1 && !isExtended) {
          setIsExtended(true);
          return 240;
        }
        return Math.max(0, prev - 1);
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isExtended]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (

    <div className="min-h-screen bg-[#020617] py-12 px-6 flex items-center justify-center relative overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-0 left-0 w-[800px] h-[800px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* Left Column: Value Proposition */}
        <div className="order-2 lg:order-1 space-y-8 animate-question-enter">
          <div>
            <Logo className="w-16 h-16 mb-8" />
            <h1 className="text-4xl lg:text-5xl font-black font-lexend text-white leading-tight mb-6">
              {t.paymentTitle}
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
              Unlock your verified cognitive profile now. Join the top percentile of global thinkers.
            </p>
          </div>

          <div className="space-y-4">
            {[
              t.paymentFeature1,
              t.paymentFeature2,
              t.paymentFeature3,
              t.paymentFeature4
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 font-bold">✓</div>
                <span className="text-slate-200 font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 flex items-center gap-4 opacity-60">
            <div className="flex -space-x-3">
              {[
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop&crop=faces",
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop&crop=faces",
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces",
                "https://images.unsplash.com/photo-1521119989659-a83eee488058?w=64&h=64&fit=crop&crop=faces"
              ].map((src, i) => (
                <img key={i} src={src} className="w-10 h-10 rounded-full border-2 border-[#020617] object-cover" alt="User" />
              ))}
              <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-[#020617] flex items-center justify-center text-[10px] font-bold text-white">
                +10k
              </div>
            </div>
            <div className="text-sm font-bold text-slate-500">Trusted by 10,000+ users</div>
          </div>
        </div>

        {/* Right Column: Offer Card */}
        <div className="order-1 lg:order-2">
          <div className="glass rounded-[3rem] border-white/10 p-2 relative shadow-2xl overflow-hidden">

            {/* Timer Banner */}
            <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-r from-red-500/10 via-red-500/20 to-red-500/10 backdrop-blur-md flex items-center justify-center gap-3 border-b border-red-500/20 z-20">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-red-400 font-black uppercase tracking-widest text-xs">Offer Expires In:</span>
              <span className="font-mono font-black text-2xl text-white tracking-widest">{formatTime(timeLeft)}</span>
            </div>

            <div className="px-8 pt-24 pb-10 text-center relative z-10">
              <div className="inline-block px-4 py-1 rounded-full bg-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-6 border border-indigo-500/30">
                Premium Access
              </div>

              <div className="mb-2">
                <span className="text-slate-500 line-through text-2xl font-bold decoration-red-500/50 decoration-2">{t.paymentOld}</span>
              </div>

              <div className="flex items-center justify-center gap-2 mb-2 scale-110">
                <span className="text-6xl lg:text-8xl font-black text-white tracking-tight drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                  {t.paymentPrice}
                </span>
              </div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-10">One-time payment • Instant Access</div>

              <Button
                fullWidth
                size="lg"
                className="h-20 text-xl shadow-[0_0_40px_rgba(79,70,229,0.3)] hover:shadow-[0_0_60px_rgba(79,70,229,0.5)] bg-gradient-to-r from-indigo-600 to-violet-600 border-none relative overflow-hidden group"
                onClick={() => setIsModalOpen(true)}
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="relative z-10">{t.paymentBtn}</span>
              </Button>

              <div className="mt-8 flex justify-center gap-4 opacity-40 grayscale">
                {/* Payment Icons */}
                <svg className="h-6 w-auto" viewBox="0 0 36 24" fill="none"><rect width="36" height="24" rx="4" fill="white" fillOpacity="0.1" /><path d="M22.046 15.111l-.898-4.524h2.825l.542 3.02c.07.411.396.657 1.05.657.96 0 1.637-.68 1.637-2.184 0-2.072-1.309-3.23-3.665-3.23-2.618 0-4.045 1.4-4.045 3.513 0 1.936 1.45 3.091 3.42 3.091 1.761 0 2.85-.75 2.85-.75l-.462-2.368s-.703.351-1.396.351c-.672 0-.895-.297-.895-.759 0-.022 0-.067.005-.133l.03-.184h-2.19l-1.343 6.944h2.53z" fill="white" /></svg>
                <svg className="h-6 w-auto" viewBox="0 0 36 24" fill="none"><rect width="36" height="24" rx="4" fill="white" fillOpacity="0.1" /><circle cx="12" cy="12" r="6" fill="#EB001B" /><circle cx="24" cy="12" r="6" fill="#F79E1B" /><path d="M18 16a4 4 0 0 0 0-8 4 4 0 0 0 0 8z" fill="#FF5F00" /></svg>
              </div>
            </div>
          </div>
        </div>

        <StripeModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          price={t.paymentPrice}
          onSuccess={() => {
            setIsModalOpen(false);
            onSuccess();
          }}
        />

      </div>
    </div>
  );
};

export default PaymentPage;
