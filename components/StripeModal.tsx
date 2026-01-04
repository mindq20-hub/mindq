
import React, { useState } from 'react';
import { Button } from './Button';

interface StripeModalProps {
    isOpen: boolean;
    onClose: () => void;
    price: string;
    onSuccess: (data: { name: string; email: string }) => void;
}

export const StripeModal: React.FC<StripeModalProps> = ({ isOpen, onClose, price, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', cardNumber: '', expiry: '', cvc: '' });

    if (!isOpen) return null;

    const handlePay = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            onSuccess(formData);
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-question-enter">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="flex items-center gap-2">
                        <div className="font-bold text-slate-800">Pay with card</div>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handlePay} className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Email</label>
                        <input
                            type="email"
                            className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none text-slate-700 font-medium"
                            placeholder="you@example.com"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Card Information</label>
                        <div className="border border-slate-200 rounded-lg overflow-hidden">
                            <input
                                type="text"
                                className="w-full h-10 px-3 border-b border-slate-200 outline-none text-slate-700 font-medium placeholder-slate-400"
                                placeholder="0000 0000 0000 0000"
                                required
                                maxLength={19}
                                value={formData.cardNumber || ''}
                                onChange={(e) => {
                                    const v = e.target.value.replace(/\D/g, '').substring(0, 16);
                                    const formatted = v.match(/.{1,4}/g)?.join(' ') || v;
                                    setFormData({ ...formData, cardNumber: formatted });
                                }}
                            />
                            <div className="flex divide-x divide-slate-200">
                                <input
                                    type="text"
                                    className="w-1/2 h-10 px-3 outline-none text-slate-700 font-medium placeholder-slate-400"
                                    placeholder="MM / YY"
                                    required
                                    maxLength={5}
                                    value={formData.expiry || ''}
                                    onChange={(e) => {
                                        const v = e.target.value.replace(/\D/g, '').substring(0, 4);
                                        const formatted = v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v;
                                        setFormData({ ...formData, expiry: formatted });
                                    }}
                                />
                                <input
                                    type="text"
                                    className="w-1/2 h-10 px-3 outline-none text-slate-700 font-medium placeholder-slate-400"
                                    placeholder="CVC"
                                    required
                                    maxLength={4}
                                    value={formData.cvc || ''}
                                    onChange={(e) => {
                                        const v = e.target.value.replace(/\D/g, '').substring(0, 4);
                                        setFormData({ ...formData, cvc: v });
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Name on card</label>
                        <input
                            type="text"
                            className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none text-slate-700 font-medium"
                            placeholder="John Doe"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="pt-4">
                        <Button
                            type="submit"
                            fullWidth
                            size="lg"
                            disabled={loading}
                            className="bg-[#635BFF] hover:bg-[#5851E0] shadow-none border-none h-11 text-base font-semibold"
                        >
                            {loading ? (
                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                `Pay ${price}`
                            )}
                        </Button>
                        <div className="mt-3 text-center flex items-center justify-center gap-1 text-[10px] text-slate-400 font-medium">
                            <span>Powered by</span>
                            <span className="font-bold text-slate-500">Stripe</span>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};
