
import React from 'react';
import { Logo } from './Logo';

interface CertificateProps {
    name: string;
    gender: string;
    iqScore: number;
    date: string;
}

export const Certificate: React.FC<CertificateProps> = ({ name, gender, iqScore, date }) => {
    const isMale = gender?.toLowerCase() === 'masculino' || gender?.toLowerCase() === 'male';

    // Theme configuration
    const theme = isMale
        ? {
            border: "border-slate-800",
            textParams: "text-slate-600",
            accent: "text-cyan-600",
            bgGradient: "from-slate-50 to-cyan-50/30",
            badge: "bg-cyan-600"
        }
        : {
            border: "border-rose-900/20",
            textParams: "text-rose-600/80",
            accent: "text-rose-500",
            bgGradient: "from-rose-50 to-purple-50/30",
            badge: "bg-rose-500"
        };

    return (
        <div className="w-full max-w-4xl mx-auto bg-white p-8 animate-question-enter">
            <div className={`w-full aspect-[1.414] relative bg-white border-[20px] ${theme.border} p-12 flex flex-col items-center text-center shadow-2xl relative overflow-hidden certificate-print`}>

                {/* Background Pattern */}
                <div className={`absolute inset-0 bg-gradient-to-br ${theme.bgGradient} opacity-50 pointer-events-none`} />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />

                {/* Content */}
                <div className="relative z-10 w-full h-full flex flex-col justify-between border-2 border-slate-900/5 p-8">

                    {/* Header */}
                    <div className="space-y-6">
                        <div className="flex justify-center opacity-80 scale-90">
                            <Logo className="w-16 h-16" />
                        </div>
                        <div className="space-y-2">
                            <h1 className="text-5xl font-serif font-bold tracking-wider text-slate-800 uppercase">Certificate</h1>
                            <h2 className="text-lg font-serif italic text-slate-500 tracking-widest">Of Cognitive Excellence</h2>
                        </div>
                    </div>

                    {/* User Info */}
                    <div className="space-y-6 my-8">
                        <p className="text-slate-500 font-serif italic text-lg">This certifies that</p>
                        <h3 className={`text-4xl md:text-6xl font-script ${theme.accent} py-4 border-b border-slate-200 inline-block px-12 min-w-[50%]`}>
                            {name || "Anonymous User"}
                        </h3>
                        <p className="text-slate-500 font-serif italic text-lg max-w-2xl mx-auto leading-relaxed">
                            Has successfully completed the MindQ Advanced Intelligence Assessment, demonstrating exceptional cognitive capabilities in pattern recognition, spatial reasoning, and logical deduction.
                        </p>
                    </div>

                    {/* Stats Row */}
                    <div className="flex justify-center gap-12 py-8">
                        <div className="text-center">
                            <div className={`text-3xl font-black ${theme.accent}`}>{iqScore}</div>
                            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Confirmed IQ</div>
                        </div>
                        <div className="w-px bg-slate-200" />
                        <div className="text-center">
                            <div className={`text-3xl font-black ${theme.accent}`}>Top 5%</div>
                            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Global Rank</div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-end mt-auto pt-12">
                        <div className="text-left">
                            <div className="h-10 border-b border-slate-300 w-48 mb-2 font-script text-2xl text-slate-400 opacity-60">
                                Dr. A. Silva
                            </div>
                            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Lead Psychometrician</div>
                        </div>

                        <div className={`w-24 h-24 rounded-full ${theme.badge} text-white flex items-center justify-center shadow-lg`}>
                            <div className="text-center">
                                <div className="text-2xl font-black">Verified</div>
                                <div className="text-[8px] uppercase tracking-widest opacity-80">MindQ.ID</div>
                            </div>
                        </div>

                        <div className="text-right">
                            <div className="h-10 border-b border-slate-300 w-48 mb-2 flex items-end justify-end text-slate-600 font-mono text-sm pb-1">
                                {date}
                            </div>
                            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Date of Certification</div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
