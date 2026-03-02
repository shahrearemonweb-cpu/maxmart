import { useNavigate } from 'react-router-dom';
import { Header, Footer, Button } from '../components';

const OrderConfirmation = () => {
    const navigate = useNavigate();
    const orderId = `NXM-${Math.floor(Math.random() * 90000 + 10000)}`;
    const estimatedDelivery = 'February 24 – 26, 2026';

    return (
        <div className="min-h-screen bg-[var(--color-surface)] flex flex-col">
            <Header />
            <main className="flex-1 pt-32 pb-20 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl aspect-square bg-gradient-to-br from-[var(--color-brand)]/10 to-transparent blur-3xl rounded-full" />

                <div className="container relative z-10">
                    <div className="max-w-2xl mx-auto text-center">
                        {/* Cinematic Success State */}
                        <div className="relative w-32 h-32 mx-auto mb-10">
                            <div className="absolute inset-0 bg-[var(--color-success)]/20 blur-2xl rounded-full animate-pulse" />
                            <div className="relative w-full h-full bg-white rounded-[40px] shadow-2xl flex items-center justify-center border-2 border-[var(--color-success)]/10 animate-bounce">
                                <svg className="w-16 h-16 text-[var(--color-success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-black text-[var(--color-text-primary)] mb-4 tracking-tighter">
                            Order Secured. 🎉
                        </h1>
                        <p className="text-lg font-bold text-[var(--color-text-muted)] mb-12 max-w-md mx-auto leading-relaxed">
                            Gratitude for choosing NexMart. Your curation is now being prepared for expedition.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            {/* Glassmorphic Order Info */}
                            <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white/40 text-left hover:scale-[1.02] transition-transform">
                                <p className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-4">Reference Identity</p>
                                <span className="font-mono text-xl font-black text-[var(--color-brand)] tracking-wider">{orderId}</span>
                                <div className="mt-6 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-600">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-widest text-[var(--color-text-primary)]">Status</p>
                                        <p className="text-sm font-bold text-[var(--color-text-muted)] mt-0.5">Payment Verified</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white/40 text-left hover:scale-[1.02] transition-transform">
                                <p className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-4">Expedition Window</p>
                                <span className="text-xl font-black text-[var(--color-text-primary)] tracking-tight">{estimatedDelivery}</span>
                                <div className="mt-6 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-2xl bg-[var(--color-brand)]/10 flex items-center justify-center text-[var(--color-brand)]">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-widest text-[var(--color-text-primary)]">Method</p>
                                        <p className="text-sm font-bold text-[var(--color-text-muted)] mt-0.5">Express Doorstep</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Visual Timeline */}
                        <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-[var(--color-border)] mb-12 text-left">
                            <h3 className="text-xl font-black mb-10 tracking-tight">Expedition Progress</h3>
                            <div className="relative">
                                {/* Vertical Line */}
                                <div className="absolute left-[19px] top-2 bottom-2 w-[2px] bg-[var(--color-border)]" />

                                <div className="space-y-8">
                                    {[
                                        { icon: '🎯', title: 'Order Authenticated', desc: 'Financial transaction secured and inventory allocated.', done: true },
                                        { icon: '🏗️', title: 'Curation Phase', desc: 'Artisans are carefully preparing your selection.', done: false },
                                        { icon: '🛰️', title: 'Global Logistics', desc: 'Outbound tracking will be initiated shortly.', done: false },
                                        { icon: '🏁', title: 'Final Destination', desc: `Estimated arrival on ${estimatedDelivery.split(' – ')[0]}.`, done: false },
                                    ].map((step, i) => (
                                        <div key={i} className="flex items-start gap-6 relative group">
                                            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-lg z-10 transition-all duration-500 ${step.done ? 'bg-[var(--color-success)] text-white shadow-xl shadow-[var(--color-success)]/20 rotate-[360deg]' : 'bg-white border-2 border-[var(--color-border)]'}`}>
                                                {step.done ? '✓' : step.icon}
                                            </div>
                                            <div className="pt-0.5">
                                                <p className={`text-sm font-black uppercase tracking-widest transition-colors ${step.done ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'}`}>{step.title}</p>
                                                <p className="text-xs font-bold text-[var(--color-text-muted)] mt-1 leading-relaxed">{step.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row gap-4">
                            <Button variant="primary" size="lg" className="flex-1 h-18 text-lg rounded-[24px] shadow-2xl shadow-[var(--color-brand)]/20" onClick={() => navigate('/shop')}>
                                Continue Discovery
                            </Button>
                            <Button variant="secondary" size="lg" className="flex-1 h-18 text-lg rounded-[24px]" onClick={() => navigate('/account')}>
                                Track Expedition
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default OrderConfirmation;
