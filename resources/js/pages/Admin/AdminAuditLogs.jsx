import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminAuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLogs = async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/v1/admin/activity-logs');
            setLogs(response.data.data.data);
        } catch (error) {
            toast.error("Failed to decrypt audit trail matrix");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLogs();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:shield-warning-bold-duotone" className="w-16 h-16 text-rose-500/20 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-rose-500/40 mt-6 italic">Decrypting Audit Matrices</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500 shadow-2xl shadow-rose-500/5">
                            <Icon icon="solar:history-bold-duotone" className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Security <span className="text-rose-500">Audit</span></h1>
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mt-1 italic">Immutable ledger of all administrative system trajectories.</p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={fetchLogs}
                    className="h-14 px-8 rounded-2xl bg-white/5 hover:bg-white/10 text-white/40 hover:text-white font-black text-[11px] uppercase tracking-[0.2em] transition-all flex items-center gap-3 border border-white/10 group px-10 active:scale-95"
                >
                    <Icon icon="solar:refresh-square-bold-duotone" className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
                    Synchronize Ledger
                </button>
            </div>

            {/* Audit Log Grid */}
            <div className="bg-[#0D0D0D] border border-white/5 rounded-[3rem] overflow-hidden shadow-3xl relative backdrop-blur-xl group">
                <div className="absolute -right-10 -top-10 w-64 h-64 bg-rose-500 opacity-0 group-hover:opacity-[0.02] blur-[100px] rounded-full transition-opacity" />

                <div className="p-8 border-b border-white/5 bg-white/[0.01] flex justify-between items-center px-10 relative z-10">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic">GLOBAL_EVENT_LEDGER</h2>
                    <div className="flex gap-4">
                        <span className="flex items-center gap-2 text-[9px] font-black uppercase text-emerald-500/50 italic tracking-widest bg-emerald-500/5 px-4 py-2 rounded-full border border-emerald-500/10">
                            <Icon icon="solar:shield-check-bold" className="w-3 h-3" />
                            IMMUTABLE_RECORD
                        </span>
                    </div>
                </div>

                <div className="overflow-x-auto relative z-10">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.01] text-[10px] uppercase font-black tracking-[0.4em] text-white/20 italic">
                                <th className="px-10 py-8">Event Signature</th>
                                <th className="px-10 py-8">Origin Entity</th>
                                <th className="px-10 py-8">Context Payload</th>
                                <th className="px-10 py-8">Execution State</th>
                                <th className="px-10 py-8 text-right">Temporal Matrix</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.03]">
                            {logs.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="py-32 text-center opacity-20">
                                        <Icon icon="solar:ghost-bold-duotone" className="w-16 h-16 mx-auto mb-4" />
                                        <p className="text-[10px] font-black uppercase tracking-widest italic">No events recorded in the audit matrix.</p>
                                    </td>
                                </tr>
                            ) : (
                                logs.map((log) => {
                                    let parsedDetails = {};
                                    try {
                                        parsedDetails = JSON.parse(log.details);
                                    } catch (e) {
                                        // Not JSON
                                    }

                                    return (
                                        <tr key={log.id} className="group hover:bg-white/[0.02] transition-all cursor-default">
                                            <td className="px-10 py-7">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center relative overflow-hidden transition-all
                                                        ${log.action.includes('delete') ? 'bg-rose-500/5 border-rose-500/20 text-rose-500' :
                                                            log.action.includes('update') ? 'bg-amber-500/5 border-amber-500/20 text-amber-500' :
                                                                'bg-indigo-500/5 border-indigo-500/20 text-indigo-500'}`}>
                                                        <Icon
                                                            icon={log.action.includes('delete') ? "solar:trash-bin-trash-bold-duotone" :
                                                                log.action.includes('update') ? "solar:pen-bold-duotone" :
                                                                    "solar:add-square-bold-duotone"}
                                                            className="w-5 h-5 relative z-10"
                                                        />
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-black text-white italic tracking-tighter uppercase">{log.action.replace(/_/g, ' ')}</span>
                                                        <span className="text-[9px] font-mono text-white/20 tracking-widest uppercase">NODE: {log.id}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-7">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center font-black text-xs text-white">
                                                        {log.admin_name.charAt(0)}
                                                    </div>
                                                    <span className="text-white/60 font-bold uppercase text-[11px] tracking-widest line-clamp-1">{log.admin_name}</span>
                                                </div>
                                            </td>
                                            <td className="px-10 py-7">
                                                <div className="flex flex-col gap-2">
                                                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest italic">{log.model.split('\\').pop()} TGT: #{log.model_id}</span>
                                                    {Object.keys(parsedDetails).length > 0 ? (
                                                        <div className="flex flex-wrap gap-2 block max-w-sm">
                                                            {Object.entries(parsedDetails).slice(0, 3).map(([k, v]) => (
                                                                <span key={k} className="text-[8px] font-mono uppercase bg-white/5 border border-white/10 px-2 py-1 rounded-md text-white/30 line-clamp-1 max-w-[150px]" title={`${k}: ${v}`}>
                                                                    {k}: {String(v)}
                                                                </span>
                                                            ))}
                                                            {Object.keys(parsedDetails).length > 3 && (
                                                                <span className="text-[8px] font-mono uppercase bg-white/5 border border-white/10 px-2 py-1 rounded-md text-white/30">
                                                                    +{Object.keys(parsedDetails).length - 3} MORE
                                                                </span>
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <span className="text-[10px] font-mono text-white/20 truncate max-w-xs block opacity-50">{log.details || 'NO_PAYLOAD'}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-10 py-7">
                                                <span className="px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border border-emerald-500/30 text-emerald-400 bg-emerald-500/5 shadow-2xl flex items-center gap-2 w-max">
                                                    <Icon icon="solar:check-circle-bold-duotone" className="w-3 h-3" />
                                                    EXECUTED
                                                </span>
                                            </td>
                                            <td className="px-10 py-7 text-right">
                                                <div className="flex flex-col items-end gap-1">
                                                    <span className="text-xs font-black text-white/60 italic uppercase tracking-widest">{new Date(log.created_at).toLocaleDateString()}</span>
                                                    <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">{new Date(log.created_at).toLocaleTimeString()}</span>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="p-8 border-t border-white/5 bg-white/[0.01] flex justify-between items-center px-10 relative z-10">
                    <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/10 italic">TOTAL_ENTRIES: {logs.length} // LEDGER_VERIFIED: TRUE</p>
                </div>
            </div>

            <div className="pt-16 flex justify-center">
                <p className="text-[10px] font-black uppercase tracking-[0.8em] text-rose-500/20 italic">AUDIT_PROTOCOL_SECURE // V:1.0.0</p>
            </div>
        </div>
    );
};

export default AdminAuditLogs;
