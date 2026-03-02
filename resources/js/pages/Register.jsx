import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Header, Footer, Button } from '../components';
import { useAuth } from '../context/AuthContext';
import { Icon } from '@iconify/react';

const Register = () => {
    const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
    const [agreed, setAgreed] = useState(false);
    const { register, isLoading, error } = useAuth();
    const navigate = useNavigate();

    const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.password !== form.confirm) return alert('Passwords do not match');
        const result = await register(form);
        if (result.success) navigate('/dashboard');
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
                        <h1 className="text-3xl font-black mt-10 tracking-tighter text-black">Create Archive</h1>
                        <p className="text-[var(--color-text-muted)] text-sm font-bold mt-2">Join the collective of curated artisans</p>
                    </div>

                    <div className="card p-8">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && (
                                <div className="p-3 bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/30 rounded-xl text-sm text-[var(--color-danger)]">{error}</div>
                            )}
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Full Name</label>
                                <input className="input" placeholder="John Doe" value={form.name} onChange={set('name')} required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Email Address</label>
                                <input type="email" className="input" placeholder="you@example.com" value={form.email} onChange={set('email')} required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Phone Number <span className="text-[var(--color-text-muted)] font-normal">(optional)</span></label>
                                <input type="tel" className="input" placeholder="+1 (555) 000-0000" value={form.phone} onChange={set('phone')} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Password</label>
                                <input type="password" className="input" placeholder="Min. 8 characters" value={form.password} onChange={set('password')} required minLength={8} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Confirm Password</label>
                                <input type="password" className="input" placeholder="Repeat password" value={form.confirm} onChange={set('confirm')} required />
                            </div>

                            {/* Password strength indicator */}
                            {form.password && (
                                <div className="space-y-1">
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4].map(i => {
                                            const strength = form.password.length >= 8 ? (form.password.length >= 12 ? ((/[A-Z]/.test(form.password) && /[0-9]/.test(form.password)) ? 4 : 3) : 2) : 1;
                                            return <div key={i} className={`h-1 flex-1 rounded-full ${i <= strength ? ['bg-[var(--color-danger)]', 'bg-[var(--color-warning)]', 'bg-[var(--color-brand)]', 'bg-[var(--color-success)]'][strength - 1] : 'bg-[var(--color-border)]'}`} />;
                                        })}
                                    </div>
                                    <p className="text-xs text-[var(--color-text-muted)]">
                                        {form.password.length < 8 ? 'Too short' : form.password.length < 12 ? 'Fair' : /[A-Z]/.test(form.password) && /[0-9]/.test(form.password) ? 'Strong' : 'Good'}
                                    </p>
                                </div>
                            )}

                            <label className="flex items-start gap-2 cursor-pointer">
                                <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-0.5" required />
                                <span className="text-sm text-[var(--color-text-muted)]">
                                    I agree to the{' '}
                                    <a href="/terms" className="text-[var(--color-brand)] hover:underline">Terms of Service</a>
                                    {' '}and{' '}
                                    <a href="/privacy" className="text-[var(--color-brand)] hover:underline">Privacy Policy</a>
                                </span>
                            </label>

                            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isLoading || !agreed}>
                                {isLoading ? 'Creating account…' : 'Create Account'}
                            </Button>
                        </form>
                    </div>

                    <p className="text-center text-sm text-[var(--color-text-muted)] mt-5">
                        Already have an account?{' '}
                        <Link to="/login" className="text-[var(--color-brand)] font-semibold hover:underline">Sign in</Link>
                    </p>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Register;
