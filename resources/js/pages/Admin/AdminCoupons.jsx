import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminCoupons = () => {
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentCoupon, setCurrentCoupon] = useState({
        id: null,
        code: '',
        type: 'percentage',
        value: '',
        min_spend: 0,
        usage_limit: '',
        status: true,
        expires_at: ''
    });
    const [saving, setSaving] = useState(false);

    const fetchCoupons = async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/v1/admin/coupons');
            setCoupons(response.data.data);
        } catch (error) {
            toast.error("Failed to load discount vouchers");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCoupons();
    }, []);

    const handleOpenModal = (coupon = null) => {
        if (coupon) {
            setIsEditing(true);
            setCurrentCoupon({
                ...coupon,
                min_spend: coupon.min_spend || 0,
                usage_limit: coupon.usage_limit || '',
                expires_at: coupon.expires_at ? coupon.expires_at.split('T')[0] : ''
            });
        } else {
            setIsEditing(false);
            setCurrentCoupon({
                id: null,
                code: '',
                type: 'percentage',
                value: '',
                min_spend: 0,
                usage_limit: '',
                status: true,
                expires_at: ''
            });
        }
        setShowModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (isEditing) {
                await api.put(`/api/v1/admin/coupons/${currentCoupon.id}`, currentCoupon);
                toast.success("Voucher intelligence updated");
            } else {
                await api.post('/api/v1/admin/coupons', currentCoupon);
                toast.success("New voucher minted successfully");
            }
            setShowModal(false);
            fetchCoupons();
        } catch (error) {
            toast.error(error.response?.data?.message || "Save operation failed");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to decommission this voucher? This cannot be undone.")) return;
        try {
            await api.delete(`/api/v1/admin/coupons/${id}`);
            toast.success("Voucher purged from registry");
            fetchCoupons();
        } catch (error) {
            toast.error("Deletion protocol failed");
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        try {
            await api.put(`/api/v1/admin/coupons/${id}`, { status: !currentStatus });
            toast.success("Voucher state updated");
            fetchCoupons();
        } catch (error) {
            toast.error("Patch update failed");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:ticket-bold-duotone" className="w-16 h-16 text-rose-500/20 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-rose-500/40 mt-6 italic">Calibrating Discount Parameters</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500 shadow-2xl shadow-rose-500/5">
                            <Icon icon="solar:ticket-bold-duotone" className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Voucher <span className="text-rose-500">Registry</span></h1>
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mt-1 italic">Platform-wide incentives and cryptographic discount management.</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="h-14 px-8 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-rose-500 hover:text-white transition-all flex items-center gap-3 shadow-2xl shadow-white/5 active:scale-95 group"
                >
                    <Icon icon="solar:ticket-sale-bold" className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Mint New Voucher
                </button>
            </div>

            {/* Grid Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {coupons.length === 0 ? (
                    <div className="col-span-full py-32 bg-white/5 border border-white/10 rounded-[3rem] flex flex-col items-center gap-6 opacity-20 border-dashed">
                        <Icon icon="solar:ticket-broken-bold-duotone" className="w-20 h-20" />
                        <p className="text-sm font-black uppercase tracking-widest italic">No active vouchers detected in current sector.</p>
                    </div>
                ) : (
                    coupons.map((coupon) => (
                        <div key={coupon.id} className="relative group">
                            {/* Decorative Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-amber-500/20 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            <div className="relative bg-[#0D0D0D] border border-white/5 p-8 rounded-[2.5rem] overflow-hidden shadow-2xl transition-all group-hover:border-white/10 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-8 relative z-10">
                                    <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 group-hover:border-rose-500/30 transition-all">
                                        <Icon icon="solar:link-circle-bold" className="w-4 h-4 text-rose-500" />
                                        <span className="text-sm font-black text-white italic tracking-widest font-mono uppercase">{coupon.code}</span>
                                    </div>
                                    <button
                                        onClick={() => toggleStatus(coupon.id, coupon.status)}
                                        className={`px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${coupon.status
                                                ? 'border-emerald-500/30 text-emerald-400 bg-emerald-400/5'
                                                : 'border-white/10 text-white/20'
                                            }`}
                                    >
                                        {coupon.status ? 'LIVE' : 'IDLE'}
                                    </button>
                                </div>

                                <div className="space-y-2 mb-8 flex-1">
                                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Benefit Parameters</p>
                                    <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase group-hover:text-rose-500 transition-colors">
                                        {coupon.type === 'percentage' ? `${coupon.value}% REDUCTION` : `-${coupon.value} OFF`}
                                    </h3>
                                    <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em] italic">
                                        THRESHOLD: <span className="text-emerald-500/60">${coupon.min_spend} MIN_SPEND</span>
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:border-white/10 transition-all">
                                        <p className="text-[9px] font-black uppercase tracking-widest text-white/20 mb-1">UTILIZATION</p>
                                        <p className="text-sm font-black text-white italic uppercase tracking-tighter">{coupon.usage_count} / {coupon.usage_limit || '∞'}</p>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:border-white/10 transition-all">
                                        <p className="text-[9px] font-black uppercase tracking-widest text-white/20 mb-1">EXPIRY_DATE</p>
                                        <p className="text-sm font-black text-white italic uppercase tracking-tighter">
                                            {coupon.expires_at ? new Date(coupon.expires_at).toLocaleDateString().toUpperCase() : 'INFINITE'}
                                        </p>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-white/5 flex gap-3 relative z-10 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                    <button
                                        onClick={() => handleOpenModal(coupon)}
                                        className="flex-1 h-12 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all active:scale-95"
                                    >
                                        <Icon icon="solar:pen-bold-duotone" className="w-5 h-5" />
                                        Adjust
                                    </button>
                                    <button
                                        onClick={() => handleDelete(coupon.id)}
                                        className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-white/20 hover:text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/20 flex items-center justify-center transition-all active:scale-95"
                                    >
                                        <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Voucher Minting Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-[#050505]/95 backdrop-blur-xl animate-in fade-in duration-500" onClick={() => setShowModal(false)} />

                    <form onSubmit={handleSave} className="relative w-full max-w-2xl bg-[#0F0F0F] border border-white/10 rounded-[3.5rem] shadow-4xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500">
                        {/* Modal Header */}
                        <div className="p-10 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-rose-500/5 to-transparent">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                                    <Icon icon={isEditing ? "solar:pen-new-square-bold-duotone" : "solar:add-circle-bold-duotone"} className="w-7 h-7" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-white tracking-tighter italic uppercase">{isEditing ? 'Adjust Voucher' : 'Mint Voucher'}</h2>
                                    <p className="text-[9px] text-white/30 uppercase font-black tracking-[0.4em]">{isEditing ? `VOUCHER_ID: #${currentCoupon.id}` : 'VERSION_CONTROL: NEW_MINT'}</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="w-14 h-14 rounded-2xl bg-white/5 hover:bg-rose-500/10 hover:text-rose-500 text-white/20 flex items-center justify-center transition-all active:scale-90"
                            >
                                <Icon icon="solar:close-circle-bold-duotone" className="w-7 h-7" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-12 space-y-10 max-h-[60vh] overflow-y-auto">
                            <div className="grid grid-cols-2 gap-10">
                                {/* Code Input */}
                                <div className="space-y-3 col-span-2 md:col-span-1">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Voucher Token (Code)</label>
                                    <div className="relative group">
                                        <Icon icon="solar:hashtag-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-rose-500 transition-colors w-5 h-5" />
                                        <input
                                            type="text"
                                            required
                                            value={currentCoupon.code}
                                            onChange={e => setCurrentCoupon({ ...currentCoupon, code: e.target.value.toUpperCase() })}
                                            className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-rose-500/50 focus:ring-4 focus:ring-rose-500/10 transition-all uppercase"
                                            placeholder="OFFER2025..."
                                        />
                                    </div>
                                </div>

                                {/* Type Selection */}
                                <div className="space-y-3 col-span-2 md:col-span-1">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Benefit Tier (Type)</label>
                                    <div className="relative group">
                                        <Icon icon="solar:layers-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-rose-500 transition-colors w-5 h-5" />
                                        <select
                                            value={currentCoupon.type}
                                            onChange={e => setCurrentCoupon({ ...currentCoupon, type: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 pl-16 pr-12 text-white text-sm font-black italic focus:outline-none focus:border-rose-500/50 appearance-none uppercase tracking-widest"
                                        >
                                            <option className="bg-[#0A0A0A]" value="percentage">Percentage Reduction</option>
                                            <option className="bg-[#0A0A0A]" value="fixed">Fixed Currency Deduction</option>
                                        </select>
                                        <Icon icon="solar:alt-arrow-down-bold-duotone" className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                                    </div>
                                </div>

                                {/* Value Input */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Benefit Value</label>
                                    <div className="relative group">
                                        <Icon icon="solar:checklist-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-rose-500 transition-colors w-5 h-5" />
                                        <input
                                            type="number"
                                            required
                                            value={currentCoupon.value}
                                            onChange={e => setCurrentCoupon({ ...currentCoupon, value: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-rose-500/50 transition-all font-mono"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>

                                {/* Usage Limit */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Utilization Limit</label>
                                    <div className="relative group">
                                        <Icon icon="solar:users-group-two-rounded-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-rose-500 transition-colors w-5 h-5" />
                                        <input
                                            type="number"
                                            value={currentCoupon.usage_limit}
                                            onChange={e => setCurrentCoupon({ ...currentCoupon, usage_limit: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-rose-500/50 transition-all font-mono"
                                            placeholder="Leave blank for ∞"
                                        />
                                    </div>
                                </div>

                                {/* Min Spend */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Min Expenditure</label>
                                    <div className="relative group">
                                        <Icon icon="solar:wad-of-money-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-rose-500 transition-colors w-5 h-5" />
                                        <input
                                            type="number"
                                            value={currentCoupon.min_spend}
                                            onChange={e => setCurrentCoupon({ ...currentCoupon, min_spend: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-rose-500/50 transition-all font-mono"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>

                                {/* Expiry Date */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Decommission Date</label>
                                    <div className="relative group">
                                        <Icon icon="solar:calendar-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-rose-500 transition-colors w-5 h-5" />
                                        <input
                                            type="date"
                                            value={currentCoupon.expires_at}
                                            onChange={e => setCurrentCoupon({ ...currentCoupon, expires_at: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-rose-500/50 transition-all font-mono"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-12 border-t border-white/5 bg-white/[0.01] flex gap-6">
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="flex-1 h-16 rounded-2xl bg-white/5 text-white/40 font-black text-[11px] uppercase tracking-[0.2em] hover:bg-white/10 hover:text-white transition-all shadow-xl active:scale-95"
                            >
                                Discard
                            </button>
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-[2] h-16 rounded-2xl bg-rose-500 text-white font-black text-[11px] uppercase tracking-[0.2em] hover:bg-rose-600 transition-all shadow-2xl shadow-rose-500/20 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {saving ? (
                                    <>
                                        <Icon icon="solar:refresh-circle-bold-duotone" className="w-5 h-5 animate-spin" />
                                        MINTING IN PROGRESS...
                                    </>
                                ) : (
                                    <>
                                        <Icon icon="solar:shield-check-bold-duotone" className="w-5 h-5" />
                                        COMMIT TO REGISTRY
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AdminCoupons;
