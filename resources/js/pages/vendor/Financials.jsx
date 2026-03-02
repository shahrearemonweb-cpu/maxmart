import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { useVendorDashboard } from '../../context/VendorDashboardContext';

export default function Financials() {
    const { vendor } = useVendorDashboard();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get('/api/v1/vendor/dashboard');
                setStats(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
                <div className="w-12 h-12 rounded-2xl border-4 border-emerald-500 border-t-transparent animate-spin mb-4" />
                <p className="text-sm font-black text-gray-400 uppercase tracking-widest animate-pulse">Calculating Revenue Flows...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 animate-fade-in-up pb-20">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-2">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2 italic">Financial Terminal</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium italic">Operational liquidity and revenue analysis for your sector.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-8 py-3 bg-emerald-500 text-white text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-600 shadow-xl shadow-emerald-500/20 transition-all flex items-center gap-3">
                        <Icon icon="solar:history-bold-duotone" className="w-5 h-5" />
                        Treasury Logs
                    </button>
                </div>
            </div>

            {/* Insight Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { title: 'Gross Revenue', value: `$${parseFloat(stats?.total_sales || 0).toFixed(2)}`, icon: 'solar:graph-up-bold-duotone', color: 'emerald', trend: '+14%' },
                    { title: 'Available Liquidity', value: `$${parseFloat(vendor?.balance || 0).toFixed(2)}`, icon: 'solar:wallet-bold-duotone', color: 'sky', trend: 'Active' },
                    { title: 'Operational Volume', value: stats?.total_orders || 0, icon: 'solar:chart-square-bold-duotone', color: 'rose', trend: 'Orders' },
                ].map((card, idx) => (
                    <div key={card.title} className="group relative bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[32px] p-8 shadow-sm overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                        <div className="flex justify-between items-start mb-6 relative z-10">
                            <div className={`w-14 h-14 rounded-2xl bg-${card.color}-500/10 text-${card.color}-500 flex items-center justify-center border border-${card.color}-500/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                                <Icon icon={card.icon} className="w-8 h-8" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">{card.trend}</span>
                        </div>
                        <div className="relative z-10">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 mb-1.5 italic">{card.title}</p>
                            <p className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter italic">{card.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Liquidity Transfer Section */}
            <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[40px] p-10 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-500/10 transition-all duration-700" />

                <div className="max-w-2xl">
                    <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 mb-8">
                        <Icon icon="solar:square-transfer-horizontal-bold-duotone" className="w-8 h-8" />
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter mb-4 uppercase italic">Liquidity Extraction</h2>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-10 leading-relaxed italic">Initiate a secure transfer of your available treasury funds to your designated banking coordinates. Standard verification cycles range from <span className="text-gray-900 dark:text-white font-black underline">48 to 72 hours</span>.</p>

                    <div className="flex flex-col sm:flex-row gap-4 items-end">
                        <div className="flex-1 w-full sm:w-auto">
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1 italic">Transfer Amount (USD)</label>
                            <div className="relative">
                                <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-emerald-500">$</span>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[22px] pl-10 pr-6 py-4 text-sm font-black text-gray-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all"
                                />
                            </div>
                        </div>
                        <button className="w-full sm:w-auto px-10 py-4 bg-emerald-500 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-[22px] hover:bg-emerald-600 shadow-xl shadow-emerald-500/20 transition-all active:scale-95 flex items-center justify-center gap-3">
                            <Icon icon="solar:alt-arrow-right-bold-duotone" className="w-5 h-5" />
                            Execute Transfer
                        </button>
                    </div>
                </div>
            </div>

            {/* Treasury History Placeholder */}
            <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[40px] overflow-hidden">
                <div className="px-10 py-8 border-b border-gray-100 dark:border-gray-700/50 flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/20">
                    <div className="flex items-center gap-3">
                        <Icon icon="solar:clipboard-list-bold-duotone" className="w-6 h-6 text-gray-400" />
                        <h2 className="text-lg font-black text-gray-900 dark:text-white tracking-tighter uppercase italic">Transaction Archives</h2>
                    </div>
                    <button className="text-[10px] font-black text-emerald-500 uppercase tracking-widest hover:underline italic">Filter Records</button>
                </div>
                <div className="py-20 flex flex-col items-center justify-center gap-4 opacity-30">
                    <Icon icon="solar:folder-path-connect-linear" className="w-12 h-12" />
                    <p className="text-xs font-black uppercase tracking-[0.2em]">No historical archives detected for this cycle.</p>
                </div>
            </div>
        </div>
    );
}

