import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';
import { useUserDashboard } from '../../context/UserDashboardContext';

export default function Wallet() {
    const { wallet, fetchWallet } = useUserDashboard();
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await api.get('/api/v1/user/wallet/transactions');
                setTransactions(data.data ?? []);
            } catch { toast.error('Failed to load transactions'); }
            finally { setLoading(false); }
        };
        load();
        fetchWallet();
    }, []);

    return (
        <div className="space-y-5">
            <h1 className="text-2xl font-black text-gray-800 dark:text-white">My Wallet</h1>

            {/* Balance Card */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-7 text-white shadow-xl shadow-emerald-500/25 relative overflow-hidden">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/5" />
                    <div className="absolute -bottom-16 -left-10 w-64 h-64 rounded-full bg-white/5" />
                </div>
                <p className="text-sm font-semibold text-emerald-100 uppercase tracking-widest mb-2">Available Balance</p>
                <p className="text-5xl font-black">${wallet?.balance?.toFixed(2) ?? '0.00'}</p>
                <p className="text-sm text-emerald-200 mt-2">Your wallet balance can be used at checkout</p>
            </div>

            {/* Transaction History */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100 dark:border-white/10">
                    <h2 className="font-bold text-gray-800 dark:text-white">Transaction History</h2>
                </div>

                {loading ? (
                    <div className="py-12 flex justify-center"><div className="w-8 h-8 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin" /></div>
                ) : transactions.length === 0 ? (
                    <div className="py-14 flex flex-col items-center text-gray-400">
                        <Icon icon="solar:wallet-bold-duotone" className="w-12 h-12 mb-3 text-gray-200 dark:text-gray-600" />
                        <p className="font-semibold text-sm">No transactions yet</p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100 dark:divide-white/10">
                        {transactions.map(tx => (
                            <div key={tx.id} className="flex items-center gap-4 px-5 py-3.5">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${tx.type === 'credit' ? 'bg-emerald-100 dark:bg-emerald-900/40' : 'bg-red-100 dark:bg-red-900/40'}`}>
                                    <Icon
                                        icon={tx.type === 'credit' ? 'solar:arrow-down-linear' : 'solar:arrow-up-linear'}
                                        className={`w-5 h-5 ${tx.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-gray-800 dark:text-white truncate">{tx.description}</p>
                                    <p className="text-xs text-gray-400">{new Date(tx.created_at).toLocaleString()}</p>
                                </div>
                                <div className="text-right">
                                    <p className={`text-sm font-black ${tx.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
                                        {tx.type === 'credit' ? '+' : '-'}${parseFloat(tx.amount).toFixed(2)}
                                    </p>
                                    <p className="text-[10px] text-gray-400">Bal: ${parseFloat(tx.balance_after).toFixed(2)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
