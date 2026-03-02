import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useVendorAuth } from '../../../context/VendorAuthContext';

export default function VendorRegister() {
    const { register, token } = useVendorAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', shop_name: '', password: '', password_confirmation: '' });
    const [loading, setLoading] = useState(false);

    if (token) return <Navigate to="/vendor" replace />;

    const handleChange = (e) => setFormData(p => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const success = await register(formData);
        if (success) navigate('/vendor');
        setLoading(false);
    };

    const fields = [
        { label: 'Full Name', name: 'name', type: 'text', placeholder: 'John Doe' },
        { label: 'Email Address', name: 'email', type: 'email', placeholder: 'you@example.com' },
        { label: 'Shop Name', name: 'shop_name', type: 'text', placeholder: 'My Awesome Store' },
        { label: 'Password', name: 'password', type: 'password', placeholder: '••••••••' },
        { label: 'Confirm Password', name: 'password_confirmation', type: 'password', placeholder: '••••••••' },
    ];

    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                <div className="text-center mb-10">
                    <Link to="/" className="text-2xl font-black tracking-widest uppercase inline-flex items-center gap-2 text-emerald-400 mb-6">
                        <Icon icon="solar:shop-bold-duotone" className="w-7 h-7" />
                        Vendor Elite
                    </Link>
                    <h2 className="text-3xl font-black tracking-tighter">Create Your Store</h2>
                    <p className="text-gray-400 mt-2 text-sm">Join thousands of vendors and start selling today.</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-[28px] p-8 space-y-5 backdrop-blur-xl">
                    {fields.map(field => (
                        <div key={field.name}>
                            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">{field.label}</label>
                            <input type={field.type} name={field.name} value={formData[field.name]} onChange={handleChange} placeholder={field.placeholder} required
                                className="w-full bg-white/5 border border-white/10 rounded-[14px] px-4 py-3.5 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all placeholder:text-gray-600" />
                        </div>
                    ))}

                    <button type="submit" disabled={loading}
                        className="w-full py-4 bg-emerald-500 text-black font-black text-sm uppercase tracking-widest rounded-full hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/30 disabled:opacity-50 flex items-center justify-center gap-2 mt-2">
                        {loading ? <Icon icon="solar:spinner-linear" className="w-5 h-5 animate-spin" /> : <Icon icon="solar:shop-bold" className="w-5 h-5" />}
                        {loading ? 'Creating Store...' : 'Open My Store'}
                    </button>
                </form>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Already have an account?{' '}
                    <Link to="/vendor/login" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">Sign In</Link>
                </p>
            </div>
        </div>
    );
}
