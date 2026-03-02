import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminFinance = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    // Modal State
    const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [adminNote, setAdminNote] = useState('');

    const fetchFinanceData = async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/v1/admin/finance');
            setData(response.data.data);
        } catch (error) {
            toast.error("Failed to load financial intelligence");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFinanceData();
    }, []);

    const handleUpdateStatus = async (status) => {
        if (!selectedWithdrawal) return;
        setProcessing(true);
        try {
            await api.patch(`/api/v1/admin/finance/withdrawals/${selectedWithdrawal.id}`, {
                status,
                admin_note: adminNote
            });
            toast.success(`Treasury event synchronized: ${status.toUpperCase()}`);
            setShowModal(false);
            setAdminNote('');
            fetchFinanceData();
        } catch (error) {
            toast.error("Ledger synchronization failed");
        } finally {
            setProcessing(false);
        }
    };

    if (loading || !data) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:banknote-bold-duotone" className="w-16 h-16 text-emerald-500/20 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/40 mt-6 italic">Calculating Ecosystem Liquidity</p>
            </div>
        );
    }

    const { metrics, withdrawals } = data;

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shadow-2xl shadow-emerald-500/5">
                            <Icon icon="solar:banknote-bold-duotone" className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase text-white">Treasury <span className="text-emerald-500">& Ledger</span></h1>
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mt-1 italic">Ecosystem liquidity monitoring and merchant payout orchestration.</p>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button onClick={fetchFinanceData} className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-white/40 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center active:scale-95 group">
                        <Icon icon="solar:refresh-bold-duotone" className="w-6 h-6 group-hover:rotate-180 transition-transform duration-700" />
                    </button>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'GROSS_LIQUIDITY', value: metrics.total_revenue, icon: 'solar:wallet-bold-duotone', color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
                    { label: 'SYSTEM_COMMISSION', value: metrics.system_commission, icon: 'solar:chart-square-bold-duotone', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                    { label: 'MERCHANT_RESERVES', value: metrics.vendor_balance, icon: 'solar:safe-bold-duotone', color: 'text-amber-400', bg: 'bg-amber-500/10' },
                    { label: 'PENDING_OUTFLOW', value: metrics.pending_withdrawals, icon: 'solar:transfer-horizontal-bold-duotone', color: 'text-rose-400', bg: 'bg-rose-500/10' },
                ].map((m, i) => (
                    <div key={i} className="bg-[#0D0D0D] border border-white/5 p-8 rounded-[2.5rem] relative overflow-hidden group hover:border-white/10 transition-all h-full shadow-2xl">
                        <div className={`absolute -right-4 -top-4 w-32 h-32 ${m.bg} opacity-20 blur-3xl rounded-full group-hover:opacity-40 transition-opacity`}></div>
                        <div className="relative z-10 flex flex-col h-full">
                            <div className={`w-12 h-12 rounded-2xl ${m.bg} flex items-center justify-center ${m.color} mb-6 shadow-xl`}>
                                <Icon icon={m.icon} className="w-6 h-6" />
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-2 italic">{m.label}</h3>
                            <p className="text-3xl font-black text-white italic tracking-tighter">${Number(m.value).toLocaleString()}</p>
                            <div className="mt-auto pt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest italic">REAL_TIME_ORACLE_ACTIVE</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Withdrawals Table */}
            <div className="bg-[#0D0D0D] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-3xl relative backdrop-blur-xl">
                <div className="p-8 border-b border-white/5 bg-white/[0.01] flex justify-between items-center px-10">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic">MERCHANT_PAYOUT_LOG</h2>
                    <div className="flex gap-4">
                        <span className="flex items-center gap-2 text-[9px] font-black uppercase text-emerald-500/50 italic tracking-widest bg-emerald-500/5 px-4 py-2 rounded-full border border-emerald-500/10">
                            <Icon icon="solar:shield-check-bold" className="w-3 h-3" />
                            SECURE_LEDGER_ENCRYPTED
                        </span>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.01] text-[10px] uppercase font-black tracking-[0.4em] text-white/20 italic">
                                <th className="px-10 py-8">Entity Source</th>
                                <th className="px-10 py-8">Quantum Amount</th>
                                <th className="px-10 py-8">Transfer Protocol</th>
                                <th className="px-10 py-8">Valuation State</th>
                                <th className="px-10 py-8 text-right">Ops</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.03]">
                            {withdrawals.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="py-24 text-center opacity-20">
                                        <Icon icon="solar:ghost-bold-duotone" className="w-16 h-16 mx-auto mb-4" />
                                        <p className="text-[10px] font-black uppercase tracking-widest italic">No pending payout requests found in memory.</p>
                                    </td>
                                </tr>
                            ) : (
                                withdrawals.map((w) => (
                                    <tr key={w.id} className="group hover:bg-white/[0.02] transition-all cursor-pointer" onClick={() => { setSelectedWithdrawal(w); setShowModal(true); }}>
                                        <td className="px-10 py-7">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-emerald-500/30 transition-all relative overflow-hidden">
                                                    {w.vendor.logo ? (
                                                        <img src={`/storage/${w.vendor.logo}`} className="w-full h-full object-cover" alt="" />
                                                    ) : (
                                                        <span className="text-lg font-black italic text-white/20">{w.vendor.shop_name.charAt(0)}</span>
                                                    )}
                                                    <div className="absolute inset-0 bg-emerald-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-lg font-black text-white italic tracking-tighter uppercase group-hover:text-emerald-400 transition-colors">{w.vendor.shop_name}</span>
                                                    <span className="text-[9px] font-mono text-white/20 tracking-widest uppercase">TXN_NODE: {w.id}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <span className="text-xl font-black text-white italic tracking-tighter">${Number(w.amount).toFixed(2)}</span>
                                        </td>
                                        <td className="px-10 py-7">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40 italic flex items-center gap-2">
                                                <Icon icon="solar:card-2-bold-duotone" className="w-4 h-4 text-emerald-500/50" />
                                                {w.method}
                                            </span>
                                        </td>
                                        <td className="px-10 py-7">
                                            <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border shadow-2xl transition-all
                                                ${w.status === 'pending' ? 'border-amber-500/30 text-amber-400 bg-amber-400/5' :
                                                    w.status === 'completed' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-400/5' :
                                                        w.status === 'approved' ? 'border-blue-500/30 text-blue-400 bg-blue-400/5' :
                                                            'border-rose-500/30 text-rose-400 bg-rose-400/5'}`}>
                                                {w.status}
                                            </span>
                                        </td>
                                        <td className="px-10 py-7 text-right">
                                            <button className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-white/20 group-hover:text-white group-hover:bg-emerald-500 group-hover:border-emerald-500 flex items-center justify-center transition-all ml-auto active:scale-90 shadow-xl group/btn">
                                                <Icon icon="solar:transfer-vertical-bold-duotone" className="w-6 h-6 group-hover/btn:rotate-180 transition-transform duration-500" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="p-8 border-t border-white/5 bg-white/[0.01] flex justify-between items-center px-10">
                    <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/10 italic">TOTAL_ENTRIES: {withdrawals.length} // SESSION_LIFETIME: CALCULATED</p>
                </div>
            </div>

            {/* Payout Processing Modal */}
            {showModal && selectedWithdrawal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-[#050505]/98 backdrop-blur-2xl animate-in fade-in duration-500" onClick={() => setShowModal(false)} />

                    <div className="relative w-full max-w-2xl bg-[#0F0F0F] border border-white/10 rounded-[3.5rem] shadow-4xl overflow-hidden flex flex-col animate-in zoom-in-95 slide-in-from-bottom-12 duration-700">
                        {/* Modal Header */}
                        <div className="p-10 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-emerald-500/5 to-transparent">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shadow-2xl shadow-emerald-500/10">
                                    <Icon icon="solar:transfer-horizontal-bold-duotone" className="w-8 h-8" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-white tracking-tighter italic uppercase">Payout Execution</h2>
                                    <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.5em] mt-1 italic">MERCHANT_ID: #{selectedWithdrawal.vendor.id} // TXN_REF: #{selectedWithdrawal.id}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowModal(false)}
                                className="w-14 h-14 rounded-2xl bg-white/5 hover:bg-rose-500/10 hover:text-rose-500 text-white/20 flex items-center justify-center transition-all active:scale-90"
                            >
                                <Icon icon="solar:close-circle-bold-duotone" className="w-7 h-7" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-12 space-y-10">
                            <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-10 space-y-8">
                                <div className="flex justify-between items-end border-b border-white/5 pb-8">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 italic">Recipient Entity</p>
                                        <p className="text-2xl font-black text-white italic tracking-tighter uppercase">{selectedWithdrawal.vendor.shop_name}</p>
                                    </div>
                                    <div className="text-right space-y-1">
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 italic">Authorization Amount</p>
                                        <p className="text-3xl font-black text-emerald-500 italic tracking-tighter">${Number(selectedWithdrawal.amount).toFixed(2)}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-8 pt-4">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 italic">Transfer Protocol</p>
                                        <p className="text-sm font-black text-white/60 italic uppercase tracking-widest">{selectedWithdrawal.method}</p>
                                    </div>
                                    <div className="space-y-1 text-right">
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 italic">Initiation Matrix</p>
                                        <p className="text-sm font-black text-white/60 italic uppercase tracking-widest">{new Date(selectedWithdrawal.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Administrative Directive (Notes)</label>
                                <div className="relative group">
                                    <Icon icon="solar:pen-new-square-bold-duotone" className="absolute left-6 top-6 text-white/20 group-focus-within:text-emerald-500 transition-colors w-5 h-5" />
                                    <textarea
                                        rows="4"
                                        value={adminNote}
                                        onChange={e => setAdminNote(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all uppercase tracking-widest resize-none placeholder-white/10"
                                        placeholder="INPUT DISBURSEMENT VERIFICATION CODE OR REJECTION REASONING..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-10 border-t border-white/5 bg-white/[0.01] flex flex-col md:flex-row gap-6 px-12 pb-12">
                            <div className="flex-1 flex gap-4">
                                <button
                                    onClick={() => handleUpdateStatus('rejected')}
                                    disabled={processing || selectedWithdrawal.status !== 'pending'}
                                    className="flex-1 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 font-black text-[10px] uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all active:scale-95 disabled:opacity-20 flex items-center justify-center gap-3"
                                >
                                    <Icon icon="solar:close-circle-bold-duotone" className="w-5 h-5" />
                                    Abort Payout
                                </button>
                                {selectedWithdrawal.status === 'pending' && (
                                    <button
                                        onClick={() => handleUpdateStatus('approved')}
                                        disabled={processing}
                                        className="flex-1 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-500 font-black text-[10px] uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all active:scale-95 disabled:opacity-20 flex items-center justify-center gap-3"
                                    >
                                        <Icon icon="solar:check-read-bold-duotone" className="w-5 h-5" />
                                        Authorize
                                    </button>
                                )}
                            </div>
                            <button
                                onClick={() => handleUpdateStatus('completed')}
                                disabled={processing || (selectedWithdrawal.status !== 'pending' && selectedWithdrawal.status !== 'approved')}
                                className="flex-1 h-16 rounded-2xl bg-white text-black font-black text-[10px] uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all shadow-2xl shadow-white/5 active:scale-95 disabled:opacity-20 flex items-center justify-center gap-3"
                            >
                                {processing ? (
                                    <Icon icon="solar:refresh-circle-bold-duotone" className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Icon icon="solar:shield-check-bold-duotone" className="w-5 h-5" />
                                )}
                                DISBURSE LIQUIDITY
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminFinance;
