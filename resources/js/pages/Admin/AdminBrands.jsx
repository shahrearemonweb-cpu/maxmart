import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminBrands = () => {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentBrand, setCurrentBrand] = useState({
        id: null,
        name: '',
        status: true,
        is_featured: false,
        logo: null
    });
    const [saving, setSaving] = useState(false);

    const fetchBrands = async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/v1/admin/brands');
            setBrands(response.data.data);
        } catch (error) {
            toast.error("Failed to load brands");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBrands();
    }, []);

    const handleOpenModal = (brand = null) => {
        if (brand) {
            setIsEditing(true);
            setCurrentBrand({
                id: brand.id,
                name: brand.name,
                status: Boolean(brand.status),
                is_featured: Boolean(brand.is_featured),
                logo: brand.logo
            });
        } else {
            setIsEditing(false);
            setCurrentBrand({
                id: null,
                name: '',
                status: true,
                is_featured: false,
                logo: null
            });
        }
        setShowModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (isEditing) {
                await api.put(`/api/v1/admin/brands/${currentBrand.id}`, currentBrand);
                toast.success("Brand updated successfully");
            } else {
                await api.post('/api/v1/admin/brands', currentBrand);
                toast.success("Brand created successfully");
            }
            setShowModal(false);
            fetchBrands();
        } catch (error) {
            toast.error(error.response?.data?.message || "Save operation failed");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this brand? This might affect products associated with it.")) return;
        try {
            await api.delete(`/api/v1/admin/brands/${id}`);
            toast.success("Brand removed from registry");
            fetchBrands();
        } catch (error) {
            toast.error("Deletion protocol failed");
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        try {
            await api.put(`/api/v1/admin/brands/${id}`, { status: !currentStatus });
            toast.success("Operational state updated");
            fetchBrands();
        } catch (error) {
            toast.error("Patch update failed");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:vird-bold-duotone" className="w-16 h-16 text-emerald-500/20 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/40 mt-6 italic">Synchronizing Manufacturer Registry</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                            <Icon icon="solar:verified-check-bold-duotone" className="w-6 h-6" />
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Brand <span className="text-amber-500">Labels</span></h1>
                    </div>
                    <p className="text-xs text-white/40 uppercase font-black tracking-[0.2em] italic">Authorized merchant partners and labels.</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="h-14 px-8 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-white transition-all flex items-center gap-3 shadow-2xl shadow-white/5 active:scale-95 group"
                >
                    <Icon icon="solar:medal-star-bold" className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Register Label
                </button>
            </div>

            {/* Grid Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {brands.length === 0 ? (
                    <div className="col-span-full py-20 bg-white/5 border border-white/10 rounded-[2.5rem] flex flex-col items-center gap-4 opacity-20">
                        <Icon icon="solar:shield-warning-bold-duotone" className="w-16 h-16" />
                        <p className="text-xs font-black uppercase tracking-widest italic">No registered labels found.</p>
                    </div>
                ) : (
                    brands.map((brand) => (
                        <div key={brand.id} className="bg-[#0D0D0D] border border-white/5 p-8 rounded-[2.5rem] relative overflow-hidden group shadow-2xl transition-all hover:border-white/10">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[60px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

                            <div className="flex justify-between items-start mb-8 relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-xl text-white/40 group-hover:text-amber-500 group-hover:border-amber-500/20 transition-all overflow-hidden">
                                    {brand.logo ? (
                                        <img src={`/storage/${brand.logo}`} className="w-full h-full object-cover" />
                                    ) : (
                                        brand.name.charAt(0)
                                    )}
                                </div>
                                <button
                                    onClick={() => toggleStatus(brand.id, brand.status)}
                                    className={`px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${brand.status
                                        ? 'border-emerald-500/30 text-emerald-400 bg-emerald-400/5'
                                        : 'border-white/10 text-white/20'
                                        }`}
                                >
                                    {brand.status ? 'Active' : 'Offline'}
                                </button>
                            </div>

                            <div className="space-y-1 relative z-10">
                                <h3 className="text-xl font-black text-white italic uppercase tracking-tighter truncate">{brand.name}</h3>
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 italic truncate">SLUG_ID: {brand.slug}</p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center relative z-10">
                                <div className="flex flex-col gap-1">
                                    <span className={`text-[9px] font-black uppercase tracking-[0.3em] ${brand.is_featured ? 'text-amber-400' : 'text-white/10'}`}>
                                        {brand.is_featured ? '★ Premium Tier' : 'Standard'}
                                    </span>
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                                    <button
                                        onClick={() => handleOpenModal(brand)}
                                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white/20 hover:text-white hover:bg-white/10 flex items-center justify-center transition-all active:scale-90"
                                    >
                                        <Icon icon="solar:pen-bold-duotone" className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(brand.id)}
                                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white/20 hover:text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/30 flex items-center justify-center transition-all active:scale-90"
                                    >
                                        <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Label Registry Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-[#050505]/95 backdrop-blur-xl animate-in fade-in duration-500" onClick={() => setShowModal(false)} />

                    <form onSubmit={handleSave} className="relative w-full max-w-xl bg-[#0F0F0F] border border-white/10 rounded-[3rem] shadow-4xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500">
                        {/* Modal Header */}
                        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                                    <Icon icon={isEditing ? "solar:pen-new-square-bold-duotone" : "solar:add-circle-bold-duotone"} className="w-6 h-6" />
                                </div>
                                <div className="flex flex-col">
                                    <h2 className="text-2xl font-black text-white tracking-tighter italic uppercase">{isEditing ? 'Update Label' : 'Register Label'}</h2>
                                    <p className="text-[9px] text-white/30 uppercase font-black tracking-[0.3em]">{isEditing ? `LABEL_ID: #${currentBrand.id}` : 'VERSION_CONTROL: NEW_MERCHANT'}</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-rose-500/10 hover:text-rose-500 text-white/20 flex items-center justify-center transition-all active:scale-90"
                            >
                                <Icon icon="solar:close-circle-bold" className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-10 space-y-8">
                            {/* Brand Name */}
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Merchant Designation</label>
                                <div className="relative group">
                                    <Icon icon="solar:tag-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-amber-500 transition-colors w-5 h-5" />
                                    <input
                                        type="text"
                                        required
                                        value={currentBrand.name}
                                        onChange={e => setCurrentBrand({ ...currentBrand, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/10 transition-all"
                                        placeholder="Label Name..."
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                {/* Featured Toggle */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Tier Selection</label>
                                    <button
                                        type="button"
                                        onClick={() => setCurrentBrand({ ...currentBrand, is_featured: !currentBrand.is_featured })}
                                        className={`w-full h-[62px] rounded-2xl border flex items-center justify-center gap-3 transition-all ${currentBrand.is_featured
                                            ? 'bg-amber-500/10 border-amber-500/50 text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.1)]'
                                            : 'bg-white/5 border-white/10 text-white/20'
                                            }`}
                                    >
                                        <Icon icon={currentBrand.is_featured ? "solar:crown-star-bold" : "solar:star-linear"} className="w-5 h-5" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">{currentBrand.is_featured ? 'PREMIUM' : 'STANDARD'}</span>
                                    </button>
                                </div>

                                {/* Status Toggle */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Operational State</label>
                                    <button
                                        type="button"
                                        onClick={() => setCurrentBrand({ ...currentBrand, status: !currentBrand.status })}
                                        className={`w-full h-[62px] rounded-2xl border flex items-center justify-center gap-3 transition-all ${currentBrand.status
                                            ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500'
                                            : 'bg-white/5 border-white/10 text-white/20'
                                            }`}
                                    >
                                        <div className={`w-3 h-3 rounded-full animate-pulse ${currentBrand.status ? 'bg-emerald-500' : 'bg-white/20'}`} />
                                        <span className="text-[10px] font-black uppercase tracking-widest">{currentBrand.status ? 'ACTIVE' : 'ARCHIVED'}</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-10 border-t border-white/5 bg-white/[0.01] flex gap-4">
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
                                className="flex-[2] h-16 rounded-2xl bg-amber-500 text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-amber-600 transition-all shadow-2xl shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {saving ? (
                                    <>
                                        <Icon icon="solar:refresh-circle-bold-duotone" className="w-5 h-5 animate-spin" />
                                        Syncing Registry...
                                    </>
                                ) : (
                                    <>
                                        <Icon icon="solar:shield-check-bold-duotone" className="w-5 h-5" />
                                        Commit Registry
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

export default AdminBrands;
