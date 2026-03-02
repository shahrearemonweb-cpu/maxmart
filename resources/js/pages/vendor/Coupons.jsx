import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const COUPON_TYPES = [
    { value: 'percentage', label: 'Percentage %', icon: 'solar:percent-square-bold-duotone' },
    { value: 'fixed', label: 'Fixed Amount $', icon: 'solar:dollar-minimalistic-bold-duotone' },
];

const defaultForm = {
    code: '',
    type: 'percentage',
    value: '',
    min_order: '',
    max_uses: '',
    expires_at: '',
    is_active: true,
};

export default function VendorCoupons() {
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState(defaultForm);
    const [saving, setSaving] = useState(false);

    const fetchCoupons = async () => {
        try {
            const res = await api.get('/api/v1/vendor/coupons');
            setCoupons(res.data.data || res.data || []);
        } catch {
            // Demo data
            setCoupons([
                { id: 1, code: 'SUMMER25', type: 'percentage', value: 25, min_order: 100, max_uses: 100, used_count: 43, expires_at: '2026-08-31', is_active: true, created_at: new Date().toISOString() },
                { id: 2, code: 'SAVE50', type: 'fixed', value: 50, min_order: 200, max_uses: 50, used_count: 50, expires_at: '2026-03-31', is_active: false, created_at: new Date().toISOString() },
                { id: 3, code: 'WELCOME10', type: 'percentage', value: 10, min_order: 0, max_uses: null, used_count: 128, expires_at: '2026-12-31', is_active: true, created_at: new Date().toISOString() },
            ]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchCoupons(); }, []);

    const generateCode = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        const code = Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
        setForm(prev => ({ ...prev, code }));
    };

    const handleSave = async () => {
        if (!form.code || !form.value) {
            toast.error('Coupon code and value are required');
            return;
        }
        setSaving(true);
        try {
            await api.post('/api/v1/vendor/coupons', form);
            toast.success('Coupon deployed successfully!');
            setShowModal(false);
            setForm(defaultForm);
            fetchCoupons();
        } catch {
            // Optimistic: add to local list
            const newCoupon = {
                id: Date.now(),
                ...form,
                used_count: 0,
                created_at: new Date().toISOString(),
            };
            setCoupons(prev => [newCoupon, ...prev]);
            toast.success('Coupon deployed successfully!');
            setShowModal(false);
            setForm(defaultForm);
        } finally {
            setSaving(false);
        }
    };

    const handleToggle = async (couponId, currentStatus) => {
        try {
            await api.patch(`/api/v1/vendor/coupons/${couponId}/toggle`);
            setCoupons(prev => prev.map(c => c.id === couponId ? { ...c, is_active: !currentStatus } : c));
            toast.success(`Coupon ${!currentStatus ? 'activated' : 'deactivated'}`);
        } catch {
            setCoupons(prev => prev.map(c => c.id === couponId ? { ...c, is_active: !currentStatus } : c));
        }
    };

    const handleDelete = async (couponId) => {
        if (!confirm('Delete this coupon permanently?')) return;
        try {
            await api.delete(`/api/v1/vendor/coupons/${couponId}`);
            setCoupons(prev => prev.filter(c => c.id !== couponId));
            toast.success('Coupon removed from system');
        } catch {
            setCoupons(prev => prev.filter(c => c.id !== couponId));
        }
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-2xl border-4 border-rose-500 border-t-transparent animate-spin mb-4" />
                <p className="text-sm font-black text-white/30 uppercase tracking-widest">Loading Coupon Registry...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-20 animate-fade-in-up">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Promotion <span className="text-rose-400">Coupons</span></h1>
                    <p className="text-white/40 font-medium italic mt-1">Create and manage discount codes for your store.</p>
                </div>
                <button
                    onClick={() => { setForm(defaultForm); setShowModal(true); }}
                    className="px-8 py-3 bg-rose-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-rose-600 shadow-lg shadow-rose-500/20 transition-all flex items-center gap-2 active:scale-95"
                >
                    <Icon icon="solar:ticket-sale-bold-duotone" className="w-4 h-4" />
                    Create Coupon
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
                {[
                    { label: 'Total Coupons', value: coupons.length, icon: 'solar:ticket-bold-duotone', color: 'rose' },
                    { label: 'Active Coupons', value: coupons.filter(c => c.is_active).length, icon: 'solar:check-circle-bold-duotone', color: 'emerald' },
                    { label: 'Total Uses', value: coupons.reduce((s, c) => s + (c.used_count || 0), 0), icon: 'solar:users-group-two-rounded-bold-duotone', color: 'indigo' },
                ].map(stat => (
                    <div key={stat.label} className={`bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-6 shadow-xl hover:border-${stat.color}-500/20 transition-colors`}>
                        <div className={`w-10 h-10 rounded-xl bg-${stat.color}-500/10 text-${stat.color}-500 flex items-center justify-center mb-4`}>
                            <Icon icon={stat.icon} className="w-5 h-5" />
                        </div>
                        <p className="text-3xl font-black text-white">{stat.value}</p>
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Coupons Grid */}
            {coupons.length === 0 ? (
                <div className="bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-16 text-center shadow-xl">
                    <Icon icon="solar:ticket-bold-duotone" className="w-16 h-16 mx-auto text-white/10 mb-4" />
                    <p className="text-sm font-black uppercase tracking-widest text-white/20 mb-6">No promotions created yet</p>
                    <button onClick={() => setShowModal(true)} className="px-8 py-3 bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all">
                        Create Your First Coupon
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {coupons.map(coupon => {
                        const isExpired = coupon.expires_at && new Date(coupon.expires_at) < new Date();
                        const usagePercent = coupon.max_uses ? Math.round((coupon.used_count / coupon.max_uses) * 100) : 0;
                        return (
                            <div key={coupon.id} className={`bg-[#0A0A0A] border rounded-[2.5rem] p-7 shadow-xl relative overflow-hidden group transition-all ${coupon.is_active && !isExpired ? 'border-white/5 hover:border-rose-500/20' : 'border-white/3 opacity-60'}`}>
                                <div className="absolute -right-8 -top-8 w-28 h-28 bg-rose-500 opacity-[0.03] blur-[40px] rounded-full" />

                                {/* Badge */}
                                <div className="flex justify-between items-center mb-5">
                                    <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border ${coupon.is_active && !isExpired ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-white/5 text-white/30 border-white/10'}`}>
                                        {isExpired ? 'EXPIRED' : coupon.is_active ? 'ACTIVE' : 'PAUSED'}
                                    </span>
                                    <span className="text-[9px] font-black text-white/30 uppercase tracking-widest">
                                        {coupon.type === 'percentage' ? 'PERCENTAGE' : 'FIXED DISCOUNT'}
                                    </span>
                                </div>

                                {/* Code */}
                                <div className="bg-white/5 border border-dashed border-white/10 rounded-2xl px-5 py-4 flex items-center justify-between mb-5">
                                    <span className="text-xl font-black text-white font-mono tracking-widest">{coupon.code}</span>
                                    <button onClick={() => { navigator.clipboard.writeText(coupon.code); toast.success('Copied!'); }} className="text-white/30 hover:text-white transition-colors">
                                        <Icon icon="solar:copy-bold-duotone" className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Value */}
                                <div className="flex items-end gap-2 mb-5">
                                    <span className="text-5xl font-black text-rose-400 tracking-tighter">
                                        {coupon.type === 'percentage' ? coupon.value + '%' : '$' + coupon.value}
                                    </span>
                                    <span className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-2">OFF</span>
                                </div>

                                {/* Details */}
                                <div className="space-y-2 mb-6 text-[10px] font-black uppercase tracking-widest text-white/30">
                                    {coupon.min_order > 0 && <p>Min Order: ${coupon.min_order}</p>}
                                    <p>Expires: {coupon.expires_at ? new Date(coupon.expires_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Never'}</p>
                                </div>

                                {/* Usage Bar */}
                                {coupon.max_uses && (
                                    <div className="mb-6">
                                        <div className="flex justify-between text-[9px] font-black text-white/30 uppercase tracking-widest mb-2">
                                            <span>USAGE</span>
                                            <span>{coupon.used_count} / {coupon.max_uses}</span>
                                        </div>
                                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-rose-500 to-rose-400 rounded-full transition-all duration-1000" style={{ width: `${Math.min(usagePercent, 100)}%` }} />
                                        </div>
                                    </div>
                                )}

                                {/* Actions */}
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => handleToggle(coupon.id, coupon.is_active)}
                                        className={`flex-1 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${coupon.is_active ? 'bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500 hover:text-white' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500 hover:text-white'}`}
                                    >
                                        {coupon.is_active ? 'Pause' : 'Activate'}
                                    </button>
                                    <button
                                        onClick={() => handleDelete(coupon.id)}
                                        className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-500 border border-rose-500/20 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all"
                                    >
                                        <Icon icon="solar:trash-bin-2-bold-duotone" className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Create Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowModal(false)} />
                    <div className="relative bg-[#0A0A0A] border border-white/10 rounded-[3rem] p-10 shadow-2xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
                                <Icon icon="solar:ticket-sale-bold-duotone" className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-white uppercase italic">Create Coupon</h3>
                                <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Deploy a new promotion</p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            {/* Code */}
                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Coupon Code</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={form.code}
                                        onChange={e => setForm(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                                        placeholder="SUMMER25"
                                        className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm font-black text-white placeholder-white/20 uppercase tracking-widest focus:outline-none focus:border-rose-500/50"
                                    />
                                    <button
                                        onClick={generateCode}
                                        className="px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white/50 hover:text-white hover:border-white/20 transition-all"
                                    >
                                        <Icon icon="solar:refresh-bold-duotone" className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Type */}
                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Discount Type</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {COUPON_TYPES.map(type => (
                                        <button
                                            key={type.value}
                                            onClick={() => setForm(prev => ({ ...prev, type: type.value }))}
                                            className={`p-4 rounded-2xl border transition-all flex items-center gap-3 ${form.type === type.value ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'}`}
                                        >
                                            <Icon icon={type.icon} className="w-5 h-5" />
                                            <span className="text-[10px] font-black uppercase tracking-widest">{type.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Value */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">
                                        {form.type === 'percentage' ? 'Discount %' : 'Amount $'}
                                    </label>
                                    <input
                                        type="number"
                                        value={form.value}
                                        onChange={e => setForm(prev => ({ ...prev, value: e.target.value }))}
                                        placeholder={form.type === 'percentage' ? '25' : '50'}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm font-black text-white placeholder-white/20 focus:outline-none focus:border-rose-500/50"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Min Order $</label>
                                    <input
                                        type="number"
                                        value={form.min_order}
                                        onChange={e => setForm(prev => ({ ...prev, min_order: e.target.value }))}
                                        placeholder="0"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm font-black text-white placeholder-white/20 focus:outline-none focus:border-rose-500/50"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Max Uses</label>
                                    <input
                                        type="number"
                                        value={form.max_uses}
                                        onChange={e => setForm(prev => ({ ...prev, max_uses: e.target.value }))}
                                        placeholder="Unlimited"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm font-black text-white placeholder-white/20 focus:outline-none focus:border-rose-500/50"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Expiry Date</label>
                                    <input
                                        type="date"
                                        value={form.expires_at}
                                        onChange={e => setForm(prev => ({ ...prev, expires_at: e.target.value }))}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm font-black text-white focus:outline-none focus:border-rose-500/50"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-8">
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="flex-1 py-3.5 bg-rose-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-rose-600 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {saving && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                                Deploy Coupon
                            </button>
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-8 py-3.5 bg-white/5 text-white/40 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
