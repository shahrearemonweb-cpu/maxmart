import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminLanguages = () => {
    const [languages, setLanguages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    const fetchLanguages = async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/v1/admin/languages');
            setLanguages(response.data.data);
        } catch (error) {
            toast.error("Failed to map localization nodes");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLanguages();
    }, []);

    const toggleDefault = async (id) => {
        setProcessing(true);
        try {
            await api.patch(`/api/v1/admin/languages/${id}`, { is_default: true });
            toast.success("Primary linguistic system updated");
            fetchLanguages();
        } catch (error) {
            toast.error("Localization protocol update failed");
        } finally {
            setProcessing(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:global-bold-duotone" className="w-16 h-16 text-cyan-500/20 animate-spin-slow mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-cyan-500/40 mt-6 italic">Mapping Global Lexicon</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-[1400px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-500 shadow-2xl shadow-cyan-500/5">
                            <Icon icon="solar:global-bold-duotone" className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Global <span className="text-cyan-500">Lexicon</span></h1>
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mt-1 italic">Managing ecosystem localization and dialect infrastructure.</p>
                        </div>
                    </div>
                </div>

                <button
                    disabled={true}
                    className="h-14 px-8 rounded-2xl bg-white/5 text-white/20 font-black text-[11px] uppercase tracking-[0.2em] flex items-center gap-3 border border-white/10 cursor-not-allowed group px-10"
                    title="System Extension Locked"
                >
                    <Icon icon="solar:lock-bold-duotone" className="w-5 h-5 text-white/10" />
                    New Dialect Protocol
                </button>
            </div>

            {/* Languages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {languages.map((lang) => (
                    <div
                        key={lang.id}
                        className={`bg-[#0D0D0D] border ${lang.is_default ? 'border-amber-500/30 shadow-[0_0_30px_rgba(245,158,11,0.05)]' : 'border-white/5 hover:border-cyan-500/30'} p-8 rounded-[2.5rem] relative overflow-hidden group transition-all shadow-2xl flex flex-col`}
                    >
                        <div className={`absolute -right-10 -top-10 w-48 h-48 opacity-[0.03] blur-[80px] rounded-full transition-opacity ${lang.is_default ? 'bg-amber-500 opacity-10' : 'bg-cyan-500 group-hover:opacity-[0.08]'}`} />

                        <div className="flex items-start justify-between mb-8 relative z-10">
                            <div className={`w-14 h-14 rounded-2xl ${lang.is_default ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-white/5 text-white/20 border border-white/10 group-hover:text-cyan-400 group-hover:border-cyan-500/30'} flex items-center justify-center font-black text-xl italic uppercase tracking-tighter transition-all`}>
                                {lang.code}
                            </div>
                            {lang.is_default ? (
                                <span className="px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border border-amber-500/30 text-amber-400 bg-amber-400/5 flex items-center gap-2">
                                    <Icon icon="solar:star-fall-bold-duotone" className="w-3 h-3" />
                                    PRIMARY
                                </span>
                            ) : (
                                <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border shadow-2xl
                                    ${lang.status ? 'border-emerald-500/30 text-emerald-400 bg-emerald-400/5' : 'border-rose-500/30 text-rose-400 bg-rose-400/5'}`}>
                                    {lang.status ? 'ACTIVE' : 'OFFLINE'}
                                </span>
                            )}
                        </div>

                        <div className="space-y-1 relative z-10 flex-grow">
                            <h3 className={`text-2xl font-black italic tracking-tighter uppercase transition-colors ${lang.is_default ? 'text-amber-100' : 'text-white group-hover:text-cyan-400'}`}>
                                {lang.name}
                            </h3>
                            <p className="text-[10px] font-mono text-white/20 tracking-widest uppercase">SYS_CODE: {lang.code.toUpperCase()}</p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/5 relative z-10">
                            {!lang.is_default ? (
                                <button
                                    onClick={() => toggleDefault(lang.id)}
                                    disabled={processing || !lang.status}
                                    className="w-full h-12 rounded-xl bg-white/5 hover:bg-amber-500 hover:text-white border border-white/10 hover:border-amber-500 text-white/40 font-black text-[9px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 group/btn disabled:opacity-20 disabled:hover:bg-white/5 disabled:hover:text-white/40 disabled:hover:border-white/10"
                                >
                                    <Icon icon="solar:star-bold-duotone" className="w-4 h-4 group-hover/btn:scale-125 transition-transform" />
                                    Initialize as Primary
                                </button>
                            ) : (
                                <div className="w-full h-12 rounded-xl bg-amber-500/5 border border-amber-500/10 text-amber-500/50 font-black text-[9px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 italic">
                                    <Icon icon="solar:check-circle-bold-duotone" className="w-4 h-4" />
                                    System Default Selected
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="pt-16 flex justify-center">
                <p className="text-[10px] font-black uppercase tracking-[0.8em] text-cyan-500/20 italic">LEXICON_SYNC_ACTIVE // V:1.0.0</p>
            </div>
        </div>
    );
};

export default AdminLanguages;
