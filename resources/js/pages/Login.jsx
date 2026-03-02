import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Header, Footer, Button } from '../components';
import { useAuth } from '../context/AuthContext';
import { Icon } from '@iconify/react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { user, login, isLoading, error, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated && !isLoading) {
            if (user?.role === 'admin' || user?.role === 'super_admin') navigate('/admin', { replace: true });
            else if (user?.role === 'vendor') navigate('/vendor', { replace: true });
            else navigate('/dashboard', { replace: true });
        }
    }, [isAuthenticated, isLoading, user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(email, password);
        if (result.success) {
            const role = result.user?.role;
            if (role === 'admin' || role === 'super_admin') navigate('/admin');
            else if (role === 'vendor') navigate('/vendor');
            else navigate('/dashboard');
        }
    };


    return (
        <>
            <Header />
            <main className="min-h-screen pt-16 md:pt-20 flex items-center justify-center bg-[var(--color-surface)]">
                <div className="w-full max-w-md px-4 py-12">
                    {/* Logo */}
                    <div className="text-center mb-12">
                        <Link to="/" className="inline-flex items-center gap-3 group">
                            <div className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center shadow-xl group-hover:rotate-12 transition-all duration-500">
                                <span className="text-white font-black text-xl">N</span>
                            </div>
                            <div className="text-left">
                                <h2 className="font-black text-xl tracking-tighter leading-none">NEXMART</h2>
                                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400">Archival Elite</span>
                            </div>
                        </Link>
                        <h1 className="text-3xl font-black mt-10 tracking-tighter text-black">Welcome Back</h1>
                        <p className="text-[var(--color-text-muted)] text-sm font-bold mt-2">Re-verify your archival credentials</p>
                    </div>

                    <div className="card p-8">
                        {/* Social Login */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <button className="flex items-center justify-center gap-3 py-4 bg-gray-50 border border-gray-100 rounded-[20px] text-[11px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-500 active:scale-95 group shadow-sm">
                                <Icon icon="logos:google-icon" className="w-5 h-5" />
                                Google
                            </button>
                            <button className="flex items-center justify-center gap-3 py-4 bg-gray-50 border border-gray-100 rounded-[20px] text-[11px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-500 active:scale-95 group shadow-sm">
                                <Icon icon="logos:facebook" className="w-5 h-5" />
                                Facebook
                            </button>
                        </div>

                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-[var(--color-border)]" />
                            </div>
                            <div className="relative flex justify-center text-xs text-[var(--color-text-muted)] bg-[var(--color-card)] px-3">or sign in with email</div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && (
                                <div className="p-3 bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/30 rounded-xl text-sm text-[var(--color-danger)]">
                                    {error}
                                </div>
                            )}
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    className="input"
                                    placeholder="you@example.com"
                                    required
                                    autoComplete="email"
                                />
                            </div>
                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-sm font-medium">Password</label>
                                    <a href="/forgot-password" className="text-xs text-[var(--color-brand)] hover:underline">Forgot password?</a>
                                </div>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        className="input pr-10"
                                        placeholder="••••••••"
                                        required
                                        autoComplete="current-password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                                    >
                                        <Icon
                                            icon={showPassword ? "solar:eye-closed-bold" : "solar:eye-bold"}
                                            className="w-5 h-5"
                                        />
                                    </button>
                                </div>
                            </div>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="rounded" />
                                <span className="text-sm text-[var(--color-text-muted)]">Remember me for 30 days</span>
                            </label>
                            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isLoading}>
                                {isLoading ? 'Signing in…' : 'Sign In'}
                            </Button>
                        </form>
                    </div>

                    <p className="text-center text-sm text-[var(--color-text-muted)] mt-5">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-[var(--color-brand)] font-semibold hover:underline">Create one free</Link>
                    </p>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Login;
