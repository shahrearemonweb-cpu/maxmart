import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';
import { useUserDashboard } from '../../context/UserDashboardContext';

export default function Loyalty() {
    const { loyalty, fetchWallet } = useUserDashboard();
    const [copied, setCopied] = useState(false);

    useEffect(() => { fetchWallet(); }, []);

    const copyCode = () => {
        if (!loyalty?.referral_code) return;
        navigator.clipboard.writeText(loyalty.referral_code).then(() => {
            setCopied(true);
            toast.success('Referral code copied!');
            setTimeout(() => setCopied(false), 2000);
        });
    };

    const copyLink = () => {
        if (!loyalty?.referral_code) return;
        const link = `${window.location.origin}/register?ref=${loyalty.referral_code}`;
        navigator.clipboard.writeText(link).then(() => {
            toast.success('Referral link copied!');
        });
    };

    const HOW_TO_EARN = [
        { icon: 'solar:bag-check-bold-duotone', label: 'Place an order', pts: '+10 pts per $1 spent', color: 'violet' },
        { icon: 'solar:user-plus-bold-duotone', label: 'Refer a friend', pts: '+500 pts per referral', color: 'emerald' },
        { icon: 'solar:star-bold-duotone', label: 'Write a review', pts: '+50 pts per review', color: 'amber' },
        { icon: 'solar:check-circle-bold-duotone', label: 'Complete profile', pts: '+100 pts one-time', color: 'sky' },
    ];

    const colorMap = {
        violet: 'from-violet-500 to-indigo-600',
        emerald: 'from-emerald-500 to-teal-600',
        amber: 'from-amber-400 to-orange-500',
        sky: 'from-sky-500 to-blue-600',
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-black text-gray-800 dark:text-white">Loyalty & Referrals</h1>

            {/* Points Banner */}
            <div className="bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-800 rounded-3xl p-7 text-white shadow-xl shadow-violet-500/25 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
                <div className="absolute -bottom-16 left-16 w-56 h-56 rounded-full bg-white/5 pointer-events-none" />
                <div className="relative">
                    <p className="text-sm font-semibold text-violet-200 uppercase tracking-widest mb-2">Your Points Balance</p>
                    <div className="flex items-end gap-3">
                        <p className="text-6xl font-black">{(loyalty?.points ?? 0).toLocaleString()}</p>
                        <p className="text-lg font-bold text-violet-300 mb-1">pts</p>
                    </div>
                    <p className="text-sm text-violet-200 mt-2">≈ <span className="font-bold text-white">${loyalty?.points_value?.toFixed(2) ?? '0.00'}</span> redeemable value · $1 per 100 pts</p>
                </div>
            </div>

            {/* Referral Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg">
                        <Icon icon="solar:gift-bold-duotone" className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-800 dark:text-white">Referral Program</h2>
                        <p className="text-xs text-gray-400">Earn 500 pts for every friend who registers</p>
                    </div>
                    {loyalty?.referred_count > 0 && (
                        <div className="ml-auto text-right">
                            <p className="text-2xl font-black text-violet-600 dark:text-violet-400">{loyalty.referred_count}</p>
                            <p className="text-xs text-gray-400">referrals</p>
                        </div>
                    )}
                </div>

                <div className="space-y-3">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-1.5">Your Referral Code</label>
                        <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-100 dark:bg-white/10 rounded-xl px-4 py-2.5 font-mono font-bold text-violet-600 dark:text-violet-400 text-sm tracking-wider">
                                {loyalty?.referral_code ?? 'Loading…'}
                            </div>
                            <button onClick={copyCode} className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${copied ? 'bg-emerald-500 text-white' : 'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 hover:bg-violet-200 dark:hover:bg-violet-900/60'}`}>
                                <Icon icon={copied ? 'solar:check-circle-bold' : 'solar:copy-bold'} className="w-3.5 h-3.5" />
                                {copied ? 'Copied!' : 'Copy'}
                            </button>
                        </div>
                    </div>
                    <button onClick={copyLink} className="w-full py-2.5 border-2 border-dashed border-violet-200 dark:border-violet-500/30 text-violet-600 dark:text-violet-400 text-xs font-bold rounded-xl hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors flex items-center justify-center gap-2">
                        <Icon icon="solar:link-bold" className="w-4 h-4" /> Copy Referral Link
                    </button>
                </div>
            </div>

            {/* How to Earn */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm p-6">
                <h2 className="font-bold text-gray-800 dark:text-white mb-4">How to Earn Points</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                    {HOW_TO_EARN.map(item => (
                        <div key={item.label} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-white/5 rounded-xl">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[item.color]} flex items-center justify-center flex-shrink-0 shadow-md`}>
                                <Icon icon={item.icon} className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-800 dark:text-white">{item.label}</p>
                                <p className="text-xs font-semibold text-gray-400">{item.pts}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
