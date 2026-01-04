
import React from 'react';
import { UserStats } from '../types';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';

interface AdminPageProps {
  ranking: UserStats[];
  sales: { id: string, amount: number, date: Date }[];
  onBack: () => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ ranking, sales, onBack }) => {
  const totalRevenue = sales.reduce((acc, sale) => acc + sale.amount, 0);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200">
      {/* Top Navigation Bar */}
      <nav className="border-b border-white/5 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Logo className="w-10 h-10" />
            <div>
              <h1 className="text-lg font-bold font-lexend leading-none text-white">MindQ Admin</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">Gestão de Dados e Performance</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Sair do Sistema
          </Button>
        </div>
      </nav>

      <main className="max-w-[1400px] mx-auto px-6 py-10">
        {/* Header de Boas-vindas */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold font-lexend mb-2 text-white">Visão Geral do MindQ</h2>
          <p className="text-slate-500">Acompanhe métricas de conversão, ranking de usuários e fluxo de caixa em tempo real.</p>
        </div>

        {/* Grid de KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard
            title="Receita Total"
            value={`R$ ${totalRevenue.toFixed(2)}`}
            trend="+12.5%"
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
            color="indigo"
          />
          <StatCard
            title="Testes Finalizados"
            value={ranking.length.toString()}
            trend="+48 hoje"
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
            color="emerald"
          />
          <StatCard
            title="Média de QI"
            value="108.4"
            trend="Estável"
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>}
            color="fuchsia"
          />
          <StatCard
            title="Usuários Online"
            value="242"
            trend="Live"
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>}
            color="sky"
          />
        </div>

        {/* Seção Principal de Dados */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass rounded-[2rem] border-white/5 overflow-hidden">
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.01]">
                <h3 className="text-xl font-bold font-lexend text-white">Top Performance</h3>
                <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest">MindQ Global Ranking</div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-white/[0.02] text-slate-500 text-[10px] uppercase font-black tracking-widest">
                    <tr>
                      <th className="px-8 py-4">Usuário</th>
                      <th className="px-8 py-4">País</th>
                      <th className="px-8 py-4">Score QI</th>
                      <th className="px-8 py-4">Status</th>
                      <th className="px-8 py-4 text-right">Data</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {ranking.map((user) => (
                      <tr key={user.id} className="hover:bg-white/[0.02] transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center font-bold text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                              {user.name[0]}
                            </div>
                            <div>
                              <div className="font-bold text-slate-200">{user.name}</div>
                              <div className="text-[10px] text-slate-500 uppercase tracking-tighter">{user.gender}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-slate-400">{user.country}</td>
                        <td className="px-8 py-6">
                          <div className="inline-flex items-center px-3 py-1 rounded-lg bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 font-black text-sm">
                            {user.iqEstimate.toFixed(0)}
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${user.paid ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                            {user.paid ? 'Pago' : 'Pendente'}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right text-slate-500 text-sm font-medium">
                          {user.completedAt.toLocaleDateString('pt-BR')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass rounded-[2.5rem] border-white/5 p-8 h-full bg-white/[0.01]">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold font-lexend text-white">Vendas MindQ</h3>
                <div className="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
              </div>
              <div className="space-y-6">
                {sales.length > 0 ? sales.map((sale) => (
                  <div key={sale.id} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg">💰</div>
                      <div>
                        <div className="text-sm font-bold text-slate-200">Ref: #{sale.id.slice(-5)}</div>
                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{sale.date.toLocaleDateString('pt-BR')}</div>
                      </div>
                    </div>
                    <div className="text-emerald-500 font-black">+ R$ {sale.amount.toFixed(2)}</div>
                  </div>
                )) : (
                  <div className="py-20 text-center text-slate-600 italic">Nenhuma venda registrada.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ title, value, trend, icon, color }: { title: string, value: string, trend: string, icon: React.ReactNode, color: 'indigo' | 'emerald' | 'fuchsia' | 'sky' }) => {
  const colors = {
    indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    fuchsia: 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20',
    sky: 'text-sky-400 bg-sky-500/10 border-sky-500/20'
  };

  return (
    <div className="glass p-8 rounded-[2rem] border-white/5 hover:bg-white/[0.04] transition-all group">
      <div className="flex justify-between items-start mb-6">
        <div className={`p-3 rounded-2xl border ${colors[color]} group-hover:scale-110 transition-transform`}>{icon}</div>
        <div className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${trend.startsWith('+') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-500/10 text-slate-500'}`}>{trend}</div>
      </div>
      <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{title}</div>
      <div className="text-3xl font-black font-lexend text-white">{value}</div>
    </div>
  );
};

export default AdminPage;
