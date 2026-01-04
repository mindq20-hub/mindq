
import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';

interface AdminLoginPageProps {
    onLogin: () => void;
    onBack: () => void;
}

const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onLogin, onBack }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulating a small delay for better UX
        setTimeout(() => {
            if (password === 'admin123') { // Hardcoded password as per plan
                onLogin();
            } else {
                setError('Senha incorreta. Tente novamente.');
            }
            setLoading(false);
        }, 600);
    };

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 relative overflow-hidden">
            {/* Abstract Background */}
            <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
            <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none z-0" />

            <div className="glass w-full max-w-md p-10 rounded-[2.5rem] border-white/10 relative z-10 shadow-2xl animate-question-enter">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-20 h-20 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 border border-indigo-500/20 shadow-[0_0_30px_rgba(79,70,229,0.15)]">
                        <Logo className="w-12 h-12" />
                    </div>
                    <h1 className="text-2xl font-bold font-lexend text-white mb-2">Acesso Restrito</h1>
                    <p className="text-slate-400 text-sm text-center">Digite a senha de administrador para continuar.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Senha de acesso"
                            className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all font-medium"
                            autoFocus
                        />
                        {error && <p className="text-red-400 text-xs font-bold mt-2 ml-1 flex items-center gap-1">
                            <span className="w-1 h-1 bg-red-400 rounded-full" /> {error}
                        </p>}
                    </div>

                    <div className="flex gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            className="flex-1 text-slate-400 hover:text-white"
                            onClick={onBack}
                        >
                            Voltar
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            className="flex-[2] py-4 shadow-lg shadow-indigo-500/20"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : 'Entrar'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminLoginPage;
