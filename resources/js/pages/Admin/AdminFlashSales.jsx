import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminFlashSales = () => {
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentSale, setCurrentSale] = useState({
        id: null,
        title: '',
        start_time: '',
        end_time: '',
        status: true
    });
    const [saving, setSaving] = useState(false);

    const fetchSales = async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/v1/admin/flash-sales');
            setSales(response.data.data);
        } catch (error) {
            toast.error("Failed to load flash sale events");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSales();
    }, []);

    const handleOpenModal = (sale = null) => {
        if (sale) {
            setIsEditing(true);
            setCurrentSale({
                ...sale,
                start_time: sale.start_time ? sale.start_time.substring(0, 16) : '',
                end_time: sale.end_time ? sale.end_time.substring(0, 16) : ''
            });
        } else {
            setIsEditing(false);
            setCurrentSale({
                id: null,
                title: '',
                start_time: '',
                end_time: '',
                status: true
            });
        }
        setShowModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (isEditing) {
                await api.put(`/api/v1/admin/flash-sales/${currentSale.id}`, currentSale);
                toast.success("Event parameters synchronized");
            } else {
                await api.post('/api/v1/admin/flash-sales', currentSale);
                toast.success("New high-velocity event ignited");
            }
            setShowModal(false);
            fetchSales();
        } catch (error) {
            toast.error(error.response?.data?.message || "Operation stalled");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to terminate this event? All associated discounts will be purged.")) return;
        try {
            await api.delete(`/api/v1/admin/flash-sales/${id}`);
            toast.success("Event terminated and purged");
            fetchSales();
        } catch (error) {
            toast.error("Termination protocol failed");
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        try {
            await api.put(`/api/v1/admin/flash-sales/${id}`, { status: !currentStatus });
            toast.success("Event state toggled");
            fetchSales();
        } catch (error) {
            toast.error("State transition failed");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:fire-bold-duotone" className="w-16 h-16 text-amber-500/20 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500/40 mt-6 italic">Synchronizing Event Horizions</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shadow-2xl shadow-amber-500/5">
                            <Icon icon="solar:fire-bold-duotone" className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Event <span className="text-amber-500">Ignition</span></h1>
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mt-1 italic">High-velocity promotional orchestration and temporal discounting.</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="h-14 px-8 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-white transition-all flex items-center gap-3 shadow-2xl shadow-white/5 active:scale-95 group"
                >
                    <Icon icon="solar:bolt-bold" className="w-5 h-5 group-hover:scale-125 transition-transform text-amber-500 group-hover:text-white" />
                    Deploy Flash Sale
                </button>
            </div>

            {/* List Section - Interactive Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {sales.length === 0 ? (
                    <div className="col-span-full py-32 bg-white/5 border border-white/10 rounded-[3rem] flex flex-col items-center gap-6 opacity-20 border-dashed">
                        <Icon icon="solar:ghost-bold-duotone" className="w-20 h-20" />
                        <p className="text-sm font-black uppercase tracking-widest italic">No promotional events detected in the localized timeframe.</p>
                    </div>
                ) : (
                    sales.map((sale) => (
                        <div key={sale.id} className="group relative">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-amber-500/10 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none rounded-full" />

                            <div className="relative bg-[#0D0D0D] border border-white/5 p-10 rounded-[3rem] overflow-hidden shadow-2xl transition-all group-hover:border-white/10 h-full flex flex-col">
                                <div className="flex justify-between items-start mb-10 relative z-10">
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase group-hover:text-amber-500 transition-colors">{sale.title}</h3>
                                        <div className="flex items-center gap-3">
                                            <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all ${sale.status
                                                    ? 'border-amber-500/30 text-amber-400 bg-amber-400/5 shadow-lg shadow-amber-500/10'
                                                    : 'border-white/10 text-white/20 bg-white/5'
                                                }`}>
                                                {sale.status ? 'ACTIVE_SESSION' : 'STANDBY'}
                                            </span>
                                            <span className="text-[9px] font-black uppercase tracking-widest text-white/20 italic">ID_REF: #{sale.id}</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => toggleStatus(sale.id, sale.status)}
                                        className={`w-12 h-12 rounded-2xl border transition-all flex items-center justify-center ${sale.status
                                                ? 'bg-amber-500 border-amber-400 text-black shadow-2xl shadow-amber-500/30'
                                                : 'bg-white/5 border-white/10 text-white/20 hover:text-white hover:border-white/30'
                                            }`}
                                    >
                                        <Icon icon={sale.status ? "solar:power-bold" : "solar:power-bold"} className="w-6 h-6" />
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-6 mb-10">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-amber-500/50">
                                                <Icon icon="solar:calendar-bold-duotone" className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-widest text-white/20 mb-0.5 italic">Activation</p>
                                                <p className="text-xs font-black text-white/60 tracking-tighter italic uppercase">{new Date(sale.start_time).toLocaleString().toUpperCase()}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-rose-500/50">
                                                <Icon icon="solar:clock-circle-bold-duotone" className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-widest text-white/20 mb-0.5 italic">Termination</p>
                                                <p className="text-xs font-black text-white/60 tracking-tighter italic uppercase">{new Date(sale.end_time).toLocaleString().toUpperCase()}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-white/5 border border-white/5 rounded-3xl p-6 flex flex-col justify-center items-center group-hover:border-amber-500/20 transition-all">
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-2 italic">Entity Count</p>
                                        <div className="text-4xl font-black text-white italic tracking-tighter">{sale.products_count}</div>
                                        <p className="text-[9px] font-black uppercase tracking-widest text-amber-500/40 mt-1">Products Engaged</p>
                                    </div>
                                </div>

                                <div className="mt-auto pt-8 border-t border-white/5 flex gap-4 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 duration-500">
                                    <button className="flex-1 h-14 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 hover:border-amber-500/30 transition-all active:scale-95 flex items-center justify-center gap-3">
                                        <Icon icon="solar:box-bold-duotone" className="w-5 h-5 text-amber-500" />
                                        Manage Entities
                                    </button>
                                    <button
                                        onClick={() => handleOpenModal(sale)}
                                        className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 flex items-center justify-center transition-all active:scale-95"
                                    >
                                        <Icon icon="solar:pen-bold-duotone" className="w-6 h-6" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(sale.id)}
                                        className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-white/20 hover:text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/20 flex items-center justify-center transition-all active:scale-95"
                                    >
                                        <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Event Deployment Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-[#050505]/95 backdrop-blur-2xl animate-in fade-in duration-500" onClick={() => setShowModal(false)} />

                    <form onSubmit={handleSave} className="relative w-full max-w-2xl bg-[#0F0F0F] border border-white/10 rounded-[3.5rem] shadow-4xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500">
                        {/* Modal Header */}
                        <div className="p-10 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-amber-500/5 to-transparent">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                                    <Icon icon={isEditing ? "solar:pen-new-square-bold-duotone" : "solar:fire-bold-duotone"} className="w-7 h-7" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-white tracking-tighter italic uppercase">{isEditing ? 'Sync Event' : 'Deploy Event'}</h2>
                                    <p className="text-[9px] text-white/30 uppercase font-black tracking-[0.4em]">{isEditing ? `EVENT_ID: #${currentSale.id}` : 'VERSION: FLASH_MINT_v1.0'}</p>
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
                        <div className="p-12 space-y-10">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Event Designation (Title)</label>
                                <div className="relative group">
                                    <Icon icon="solar:fire-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-amber-500 transition-colors w-5 h-5" />
                                    <input
                                        type="text"
                                        required
                                        value={currentSale.title}
                                        onChange={e => setCurrentSale({ ...currentSale, title: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/10 transition-all uppercase tracking-widest"
                                        placeholder="SEASONAL_IGNITION_2025..."
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Temporal Start</label>
                                    <div className="relative group">
                                        <Icon icon="solar:calendar-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-amber-500 transition-colors w-5 h-5" />
                                        <input
                                            type="datetime-local"
                                            required
                                            value={currentSale.start_time}
                                            onChange={e => setCurrentSale({ ...currentSale, start_time: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-8 text-white text-[11px] font-black italic focus:outline-none focus:border-amber-500/50 transition-all font-mono"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Temporal End</label>
                                    <div className="relative group">
                                        <Icon icon="solar:clock-circle-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-amber-500 transition-colors w-5 h-5" />
                                        <input
                                            type="datetime-local"
                                            required
                                            value={currentSale.end_time}
                                            onChange={e => setCurrentSale({ ...currentSale, end_time: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-8 text-white text-[11px] font-black italic focus:outline-none focus:border-amber-500/50 transition-all font-mono"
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
                                className="flex-[2] h-16 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-white transition-all shadow-2xl shadow-white/5 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {saving ? (
                                    <>
                                        <Icon icon="solar:refresh-circle-bold-duotone" className="w-5 h-5 animate-spin" />
                                        INITIATING DEPLOYMENT...
                                    </>
                                ) : (
                                    <>
                                        <Icon icon="solar:shield-check-bold-duotone" className="w-5 h-5" />
                                        IGNITE EVENT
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

export default AdminFlashSales;
