import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminCMS = () => {
    const [pages, setPages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    // Modal State
    const [selectedPage, setSelectedPage] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        content: '',
        status: 1
    });

    const fetchPages = async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/v1/admin/pages');
            setPages(response.data.data);
        } catch (error) {
            toast.error("Failed to index content nodes");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPages();
    }, []);

    const handleOpenModal = (page = null) => {
        if (page) {
            setSelectedPage(page);
            setFormData({
                title: page.title,
                slug: page.slug,
                content: page.content || '',
                status: page.status ? 1 : 0
            });
        } else {
            setSelectedPage(null);
            setFormData({
                title: '',
                slug: '',
                content: '',
                status: 1
            });
        }
        setShowModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setProcessing(true);
        try {
            if (selectedPage) {
                await api.put(`/api/v1/admin/pages/${selectedPage.id}`, formData);
                toast.success("Content node synchronized");
            } else {
                await api.post('/api/v1/admin/pages', formData);
                toast.success("New content node indexed");
            }
            setShowModal(false);
            fetchPages();
        } catch (error) {
            toast.error("Content synchronization failed");
        } finally {
            setProcessing(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:documents-bold-duotone" className="w-16 h-16 text-indigo-500/20 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500/40 mt-6 italic">Indexing System Docs</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shadow-2xl shadow-indigo-500/5">
                            <Icon icon="solar:documents-bold-duotone" className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Content <span className="text-indigo-500">Registry</span></h1>
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mt-1 italic">Managing foundational platform content and system documentation.</p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => handleOpenModal()}
                    className="h-14 px-8 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-indigo-500 hover:text-white transition-all shadow-2xl shadow-white/5 active:scale-95 flex items-center gap-3 group px-10"
                >
                    <Icon icon="solar:document-add-bold-duotone" className="w-5 h-5 group-hover:scale-125 transition-transform" />
                    Deploy New Page
                </button>
            </div>

            {/* Pages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {pages.length === 0 ? (
                    <div className="col-span-full py-32 text-center opacity-20 border border-white/5 bg-[#0D0D0D] rounded-[3rem]">
                        <Icon icon="solar:ghost-bold-duotone" className="w-16 h-16 mx-auto mb-4 text-indigo-500/50" />
                        <p className="text-[10px] font-black uppercase tracking-widest italic">No active content nodes found in registry.</p>
                    </div>
                ) : (
                    pages.map((page) => (
                        <div
                            key={page.id}
                            onClick={() => handleOpenModal(page)}
                            className="bg-[#0D0D0D] border border-white/5 p-8 rounded-[2.5rem] relative overflow-hidden group hover:border-indigo-500/30 transition-all cursor-pointer shadow-2xl"
                        >
                            <div className="absolute -right-10 -top-10 w-48 h-48 bg-indigo-500 opacity-0 group-hover:opacity-[0.05] blur-[80px] rounded-full transition-opacity" />

                            <div className="flex items-start justify-between mb-8">
                                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-all">
                                    <Icon icon="solar:document-text-bold-duotone" className="w-6 h-6" />
                                </div>
                                <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border shadow-2xl
                                    ${page.status ? 'border-emerald-500/30 text-emerald-400 bg-emerald-400/5' : 'border-white/10 text-white/20 bg-white/5'}`}>
                                    {page.status ? 'PUBLISHED' : 'DRAFT_STATE'}
                                </span>
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-xl font-black text-white italic tracking-tighter uppercase group-hover:text-indigo-400 transition-colors line-clamp-1">{page.title}</h3>
                                <p className="text-[10px] font-mono text-white/20 tracking-widest uppercase">NODE_SLUG: /{page.slug}</p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                                <span className="text-[8px] font-black text-white/10 uppercase tracking-widest italic flex items-center gap-2">
                                    <Icon icon="solar:history-bold-duotone" className="w-3 h-3" />
                                    SYNCED: {new Date(page.updated_at).toLocaleDateString()}
                                </span>
                                <Icon icon="solar:arrow-right-up-bold-duotone" className="w-5 h-5 text-white/10 group-hover:text-indigo-500 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Page Editor Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-[#050505]/98 backdrop-blur-2xl animate-in fade-in duration-500" onClick={() => setShowModal(false)} />

                    <form onSubmit={handleSave} className="relative w-full max-w-4xl bg-[#0F0F0F] border border-white/10 rounded-[3.5rem] shadow-4xl overflow-hidden flex flex-col animate-in zoom-in-95 slide-in-from-bottom-12 duration-700">
                        {/* Modal Header */}
                        <div className="p-10 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-indigo-500/5 to-transparent">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-3xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shadow-2xl shadow-indigo-500/10">
                                    <Icon icon="solar:document-bold-duotone" className="w-8 h-8" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-white tracking-tighter italic uppercase">{selectedPage ? 'Edit Content Node' : 'Initialize Node'}</h2>
                                    <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.5em] mt-1 italic">CONFIGURING_FOUNDATIONAL_PLATFORM_DOCUMENTATION</p>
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
                        <div className="p-12 space-y-10 overflow-y-auto max-h-[60vh] custom-scrollbar">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-1 italic">Public Designation (Title)</label>
                                    <div className="relative group/input">
                                        <Icon icon="solar:pen-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within/input:text-indigo-500 transition-colors w-5 h-5" />
                                        <input
                                            type="text"
                                            required
                                            value={formData.title}
                                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                                            className="w-full bg-white/[0.02] border border-white/5 rounded-3xl py-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all uppercase tracking-widest"
                                            placeholder="TERMS_OF_SERVICE_v1_0"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-1 italic">URL Directive (Slug)</label>
                                    <div className="relative group/input">
                                        <Icon icon="solar:link-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within/input:text-indigo-500 transition-colors w-5 h-5" />
                                        <input
                                            type="text"
                                            required
                                            value={formData.slug}
                                            onChange={e => setFormData({ ...formData, slug: e.target.value })}
                                            className="w-full bg-white/[0.02] border border-white/5 rounded-3xl py-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all uppercase tracking-widest"
                                            placeholder="terms-of-service"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-1 italic">Content Payload (HTML/Markdown Supported)</label>
                                <div className="relative group/input">
                                    <Icon icon="solar:document-text-bold-duotone" className="absolute left-6 top-6 text-white/10 group-focus-within/input:text-indigo-500 transition-colors w-5 h-5" />
                                    <textarea
                                        rows="12"
                                        value={formData.content}
                                        onChange={e => setFormData({ ...formData, content: e.target.value })}
                                        className="w-full bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 pl-18 pr-8 text-white text-sm font-mono focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all leading-relaxed resize-none custom-scrollbar"
                                        placeholder="INITIALIZING_CONTENT_STREAM..."
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-10">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-1 italic">Deployment State:</label>
                                <div className="flex gap-4">
                                    {[
                                        { val: 1, label: 'PUBLISHED_READY', color: 'emerald' },
                                        { val: 0, label: 'DRAFT_ONLY', color: 'slate' }
                                    ].map(opt => (
                                        <button
                                            key={opt.val}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, status: opt.val })}
                                            className={`px-6 h-10 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border
                                                ${formData.status === opt.val
                                                    ? `bg-${opt.color}-500/10 border-${opt.color}-500/30 text-${opt.color}-400 shadow-xl`
                                                    : 'bg-white/5 border-white/5 text-white/20'}`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-10 border-t border-white/5 bg-white/[0.01] flex justify-end px-12 pb-12">
                            <button
                                type="submit"
                                disabled={processing}
                                className="h-16 px-12 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-indigo-500 hover:text-white transition-all shadow-2xl shadow-white/5 active:scale-95 disabled:opacity-50 flex items-center gap-3 group"
                            >
                                {processing ? (
                                    <Icon icon="solar:refresh-circle-bold-duotone" className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Icon icon="solar:shield-check-bold-duotone" className="w-5 h-5 group-hover:scale-125 transition-transform" />
                                )}
                                Synchronize Node
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AdminCMS;
