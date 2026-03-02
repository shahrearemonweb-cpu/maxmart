import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useVendorAuth } from '../../../context/VendorAuthContext';
import { toast } from 'react-toastify';

export default function VendorLogin() {
    const { login, token } = useVendorAuth();
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    if (token) return <Navigate to="/vendor" replace />;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const result = await login(credentials.email, credentials.password, 'vendor');
        if (result.success) {
            // Check if user has a vendor profile
            if (result.user.vendor) {
                navigate('/vendor');
            } else {
                toast.error('This account is not registered as a vendor.');
            }
        }
        setLoading(false);
    };


    return (
        <div className="min-h-screen bg-black text-white flex">
            {/* Left: Branding */}
            <div className="hidden lg:flex flex-col justify-between w-[45%] bg-gradient-to-br from-gray-950 via-black to-emerald-950 p-12 border-r border-white/5">
                <Link to="/" className="text-2xl font-black tracking-widest uppercase flex items-center gap-3">
                    <Icon icon="solar:shop-bold-duotone" className="w-7 h-7 text-emerald-400" />
                    Vendor Elite
                </Link>
                <div>
                    <p className="text-5xl font-black tracking-tighter leading-tight mb-4">
                        Manage your store.<br />
                        <span className="text-emerald-400">Grow your brand.</span>
                    </p>
                    <p className="text-gray-400 text-lg">Your complete vendor command center. Analytics, orders, products — all in one place.</p>
                </div>
                <div className="flex gap-8 text-center">
                    {[['10K+', 'Products'], ['95%', 'Uptime'], ['24/7', 'Support']].map(([val, label]) => (
                        <div key={label}>
                            <p className="text-2xl font-black text-emerald-400">{val}</p>
                            <p className="text-xs text-gray-500 uppercase tracking-widest">{label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right: Form */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
                <div className="w-full max-w-md">
                    <div className="mb-10">
                        <Link to="/" className="lg:hidden text-xl font-black tracking-widest uppercase flex items-center gap-2 mb-8 text-emerald-400">
                            <Icon icon="solar:shop-bold-duotone" className="w-6 h-6" />
                            Vendor Elite
                        </Link>
                        <h2 className="text-3xl font-black tracking-tighter">Sign In</h2>
                        <p className="text-gray-400 mt-2 text-sm">Access your vendor control panel.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                            <input type="email" value={credentials.email} onChange={e => setCredentials(p => ({ ...p, email: e.target.value }))}
                                className="w-full bg-white/5 border border-white/10 rounded-[16px] px-4 py-3.5 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all placeholder:text-gray-600"
                                placeholder="vendor@example.com" required />
                        </div>
                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Password</label>
                            <div className="relative">
                                <input type={showPassword ? 'text' : 'password'} value={credentials.password} onChange={e => setCredentials(p => ({ ...p, password: e.target.value }))}
                                    className="w-full bg-white/5 border border-white/10 rounded-[16px] px-4 py-3.5 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all placeholder:text-gray-600 pr-12"
                                    placeholder="••••••••" required />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                                    <Icon icon={showPassword ? 'solar:eye-closed-linear' : 'solar:eye-linear'} className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                        <button type="submit" disabled={loading}
                            className="w-full py-4 bg-emerald-500 text-black font-black text-sm uppercase tracking-widest rounded-full hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-0.5 disabled:opacity-50 flex items-center justify-center gap-2">
                            {loading ? <Icon icon="solar:spinner-linear" className="w-5 h-5 animate-spin" /> : <Icon icon="solar:login-bold" className="w-5 h-5" />}
                            {loading ? 'Signing In...' : 'Sign In'}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 mt-8">
                        Don't have a vendor account?{' '}
                        <Link to="/vendor/register" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">Register your store</Link>
                    </p>
                    <p className="text-center mt-4">
                        <Link to="/" className="text-xs text-gray-600 hover:text-gray-400 transition-colors flex items-center justify-center gap-1">
                            <Icon icon="solar:arrow-left-linear" className="w-3 h-3" /> Back to main site
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
