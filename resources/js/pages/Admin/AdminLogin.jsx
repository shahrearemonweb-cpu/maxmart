import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminLogin = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const { login } = useAdminAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || '/admin/dashboard';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const result = await login(credentials.email, credentials.password);
        if (result.success) {
            toast.success('Admin access granted');
            navigate(from, { replace: true });
        }
        setLoading(false);
    };


    return (
        <div className="min-h-screen bg-[#0A0A0A] flex flex-col justify-center items-center relative overflow-hidden">
            {/* Architectural Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-[var(--color-brand)]/10 blur-[120px] rounded-full mix-blend-screen -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 blur-[100px] rounded-full mix-blend-screen translate-x-1/2 translate-y-1/2"></div>
                <div className="absolute inset-0 bg-[url('/architectural-grid.png')] opacity-[0.03] pointer-events-none mix-blend-overlay"></div>
            </div>

            <div className="relative z-10 w-full max-w-[440px] px-6">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-4 flex items-center justify-center gap-3">
                        <Icon icon="solar:shield-keyhole-bold-duotone" className="w-10 h-10 text-[var(--color-brand)]" />
                        NEX<span className="text-white/40">MART</span>
                    </h1>
                    <p className="text-[10px] uppercase font-black tracking-[0.4em] text-white/40">Secured Control Vector</p>
                </div>

                <div className="bg-white/5 backdrop-blur-2xl p-10 md:p-14 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50 pointer-events-none"></div>

                    <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-white/50 mb-3">Clearance Identity</label>
                            <div className="relative">
                                <Icon icon="solar:user-identifer-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                                <input
                                    type="email"
                                    required
                                    value={credentials.email}
                                    onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                                    className="w-full bg-black/40 border border-white/10 rounded-[20px] py-4 pl-14 pr-6 text-white text-sm focus:outline-none focus:border-[var(--color-brand)] focus:ring-1 focus:ring-[var(--color-brand)] transition-all font-bold placeholder-white/20"
                                    placeholder="admin@nexmart.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-white/50 mb-3">Encryption Key</label>
                            <div className="relative">
                                <Icon icon="solar:lock-keyhole-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                                <input
                                    type="password"
                                    required
                                    value={credentials.password}
                                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                    className="w-full bg-black/40 border border-white/10 rounded-[20px] py-4 pl-14 pr-6 text-white text-sm focus:outline-none focus:border-[var(--color-brand)] focus:ring-1 focus:ring-[var(--color-brand)] transition-all font-bold placeholder-white/20"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full h-16 rounded-[20px] bg-white text-black font-black text-xs uppercase tracking-[0.3em] transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] active:scale-[0.98] flex items-center justify-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <Icon icon="solar:refresh-circle-bold-duotone" className="w-5 h-5 animate-spin" />
                                    Authenticating...
                                </>
                            ) : (
                                <>
                                    Initiate Session
                                    <Icon icon="solar:alt-arrow-right-linear" className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <p className="text-center text-[9px] font-black uppercase tracking-[0.3em] text-white/20 mt-12">
                    Level 5 Clearance Required
                </p>
            </div>
        </div>
    );
};

export default AdminLogin;
