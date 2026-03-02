import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminCategories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentCategory, setCurrentCategory] = useState({
        id: null,
        name: '',
        parent_id: '',
        status: true,
        position: 0
    });
    const [saving, setSaving] = useState(false);

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/v1/admin/categories');
            setCategories(response.data.data);
        } catch (error) {
            toast.error("Failed to load categories");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleOpenModal = (cat = null) => {
        if (cat) {
            setIsEditing(true);
            setCurrentCategory({
                id: cat.id,
                name: cat.name,
                parent_id: cat.parent_id || '',
                status: Boolean(cat.status),
                position: cat.position || 0
            });
        } else {
            setIsEditing(false);
            setCurrentCategory({
                id: null,
                name: '',
                parent_id: '',
                status: true,
                position: 0
            });
        }
        setShowModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (isEditing) {
                await api.put(`/api/v1/admin/categories/${currentCategory.id}`, currentCategory);
                toast.success("Category updated successfully");
            } else {
                await api.post('/api/v1/admin/categories', currentCategory);
                toast.success("Category created successfully");
            }
            setShowModal(false);
            fetchCategories();
        } catch (error) {
            toast.error(error.response?.data?.message || "Save operation failed");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this category? All child categories might be affected.")) return;
        try {
            await api.delete(`/api/v1/admin/categories/${id}`);
            toast.success("Category deleted");
            fetchCategories();
        } catch (error) {
            toast.error(error.response?.data?.message || "Delete failed");
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        try {
            await api.put(`/api/v1/admin/categories/${id}`, { status: !currentStatus });
            toast.success("Visibility updated");
            fetchCategories();
        } catch (error) {
            toast.error("Status update failed");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:folder-2-bold-duotone" className="w-16 h-16 text-emerald-500/20 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/40 mt-6 italic">Organizing Global Taxonomy</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                            <Icon icon="solar:folder-with-files-bold-duotone" className="w-6 h-6" />
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Taxonomy <span className="text-emerald-500">Matrix</span></h1>
                    </div>
                    <p className="text-xs text-white/40 uppercase font-black tracking-[0.2em] italic">Catalog structure and hierarchical mapping.</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="h-14 px-8 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-emerald-500 hover:text-white transition-all flex items-center gap-3 shadow-2xl shadow-white/5 active:scale-95 group"
                >
                    <Icon icon="solar:add-circle-bold" className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                    New Dimension
                </button>
            </div>

            {/* List Section */}
            <div className="bg-[#0D0D0D] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-3xl relative">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 text-[10px] uppercase font-black tracking-[0.3em] text-white/20">
                                <th className="px-10 py-8 italic">Category Identity</th>
                                <th className="px-10 py-8 italic">Hierarchical Parent</th>
                                <th className="px-10 py-8 italic text-center">Protocol State</th>
                                <th className="px-10 py-8 italic text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.03]">
                            {categories.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-10 py-20 text-center">
                                        <div className="flex flex-col items-center gap-4 opacity-20">
                                            <Icon icon="solar:cloud-slash-bold-duotone" className="w-16 h-16" />
                                            <p className="text-xs font-black uppercase tracking-widest italic">No catalog entries detected.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                categories.map((cat) => (
                                    <tr key={cat.id} className="text-sm group hover:bg-white/[0.02] transition-colors">
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-emerald-500 group-hover:border-emerald-500/20 transition-all">
                                                    <Icon icon="solar:folder-bold-duotone" className="w-6 h-6" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-white font-black uppercase tracking-tighter text-lg italic">{cat.name}</span>
                                                    <span className="text-[9px] text-white/20 font-mono tracking-widest">SLUG_REF: {cat.slug}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6">
                                            {cat.parent ? (
                                                <div className="flex items-center gap-2 text-white/60">
                                                    <Icon icon="solar:arrow-right-up-linear" className="w-3 h-3 text-emerald-500" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">{cat.parent.name}</span>
                                                </div>
                                            ) : (
                                                <span className="text-[9px] font-black uppercase tracking-widest text-white/10 italic">Root Axis</span>
                                            )}
                                        </td>
                                        <td className="px-10 py-6 text-center">
                                            <button
                                                onClick={() => toggleStatus(cat.id, cat.status)}
                                                className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border transition-all ${cat.status
                                                    ? 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5 hover:bg-emerald-500 hover:text-white'
                                                    : 'border-white/10 text-white/20 hover:border-white/40 hover:text-white'
                                                    }`}
                                            >
                                                {cat.status ? 'LIVE_STREAM' : 'ARCHIVED'}
                                            </button>
                                        </td>
                                        <td className="px-10 py-6 text-right">
                                            <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                                <button
                                                    onClick={() => handleOpenModal(cat)}
                                                    className="w-11 h-11 rounded-1.5xl bg-white/5 border border-white/10 text-white/40 hover:text-white hover:bg-white/10 flex items-center justify-center transition-all shadow-xl active:scale-90"
                                                >
                                                    <Icon icon="solar:pen-bold-duotone" className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(cat.id)}
                                                    className="w-11 h-11 rounded-1.5xl bg-white/5 border border-white/10 text-white/40 hover:text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/30 flex items-center justify-center transition-all shadow-xl active:scale-90"
                                                >
                                                    <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Matrix Entry Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-[#050505]/95 backdrop-blur-xl animate-in fade-in duration-500" onClick={() => setShowModal(false)} />

                    <form onSubmit={handleSave} className="relative w-full max-w-xl bg-[#0F0F0F] border border-white/10 rounded-[3rem] shadow-4xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500">
                        {/* Modal Header */}
                        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                                    <Icon icon={isEditing ? "solar:pen-new-square-bold-duotone" : "solar:add-circle-bold-duotone"} className="w-6 h-6" />
                                </div>
                                <div className="flex flex-col">
                                    <h2 className="text-2xl font-black text-white tracking-tighter italic uppercase">{isEditing ? 'Modify Dimension' : 'Initialize Dimension'}</h2>
                                    <p className="text-[9px] text-white/30 uppercase font-black tracking-[0.3em]">{isEditing ? `ENTITY_ID: #${currentCategory.id}` : 'VERSION_CONTROL: NEW_ENTRY'}</p>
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
                            {/* Name Input */}
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Public Designation</label>
                                <div className="relative group">
                                    <Icon icon="solar:text-field-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-emerald-500 transition-colors w-5 h-5" />
                                    <input
                                        type="text"
                                        required
                                        value={currentCategory.name}
                                        onChange={e => setCurrentCategory({ ...currentCategory, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                                        placeholder="Enter Name..."
                                    />
                                </div>
                            </div>

                            {/* Parent Selector */}
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Hierarchical Anchor</label>
                                <div className="relative group">
                                    <Icon icon="solar:structure-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-emerald-500 transition-colors w-5 h-5" />
                                    <select
                                        value={currentCategory.parent_id}
                                        onChange={e => setCurrentCategory({ ...currentCategory, parent_id: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all appearance-none"
                                    >
                                        <option value="" className="bg-[#0F0F0F]">ROOT_AXIS (None)</option>
                                        {categories
                                            .filter(c => c.id !== currentCategory.id) // Prevent self-parenting
                                            .map(c => (
                                                <option key={c.id} value={c.id} className="bg-[#0F0F0F]">{c.name.toUpperCase()}</option>
                                            ))
                                        }
                                    </select>
                                    <Icon icon="solar:alt-arrow-down-linear" className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                {/* Position Input */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Sequence Logic</label>
                                    <div className="relative group">
                                        <Icon icon="solar:sort-vertical-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-emerald-500 transition-colors w-5 h-5" />
                                        <input
                                            type="number"
                                            value={currentCategory.position}
                                            onChange={e => setCurrentCategory({ ...currentCategory, position: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                                        />
                                    </div>
                                </div>

                                {/* Status Toggle */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 px-1 italic">Transmission</label>
                                    <button
                                        type="button"
                                        onClick={() => setCurrentCategory({ ...currentCategory, status: !currentCategory.status })}
                                        className={`w-full h-[62px] rounded-2xl border flex items-center justify-center gap-3 transition-all ${currentCategory.status
                                            ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500'
                                            : 'bg-white/5 border-white/10 text-white/20'
                                            }`}
                                    >
                                        <div className={`w-3 h-3 rounded-full animate-pulse ${currentCategory.status ? 'bg-emerald-500' : 'bg-white/20'}`} />
                                        <span className="text-[10px] font-black uppercase tracking-widest">{currentCategory.status ? 'LIVE_STREAM' : 'NULL_STATE'}</span>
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
                                Abort
                            </button>
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-[2] h-16 rounded-2xl bg-emerald-500 text-white font-black text-[11px] uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all shadow-2xl shadow-emerald-500/20 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {saving ? (
                                    <>
                                        <Icon icon="solar:refresh-circle-bold-duotone" className="w-5 h-5 animate-spin" />
                                        Synchronizing...
                                    </>
                                ) : (
                                    <>
                                        <Icon icon="solar:cloud-upload-bold-duotone" className="w-5 h-5" />
                                        Commit Dimension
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

export default AdminCategories;
