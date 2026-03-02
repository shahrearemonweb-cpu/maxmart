import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { useUserDashboard } from '../../context/UserDashboardContext';

const StatCard = ({ icon, label, value, sub, color = 'violet', to }) => {
    const colors = {
        violet: 'from-violet-500 to-indigo-600',
        emerald: 'from-emerald-500 to-teal-600',
        amber: 'from-amber-400 to-orange-500',
        rose: 'from-rose-500 to-pink-600',
        sky: 'from-sky-500 to-blue-600',
    };

    const card = (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-white/10 hover:shadow-md transition-shadow group cursor-pointer">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">{label}</p>
                    <p className="text-3xl font-black text-gray-800 dark:text-white">{value}</p>
                    {sub && <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{sub}</p>}
                </div>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colors[color]} flex items-center justify-center shadow-lg flex-shrink-0`}>
                    <Icon icon={icon} className="w-5 h-5 text-white" />
                </div>
            </div>
        </div>
    );

    return to ? <Link to={to}>{card}</Link> : card;
};

const STATUS_STYLES = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    shipped: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
    delivered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
};

export default function Overview() {
    const { user, wallet, loyalty } = useUserDashboard();
    const [orders, setOrders] = useState([]);
    const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0, spend: 0 });
    const [wishCount, setWishCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [ordRes, wishRes] = await Promise.all([
                    api.get('/api/v1/user/orders'),
                    api.get('/api/v1/user/wishlist'),
                ]);
                const allOrders = ordRes.data.data ?? [];
                setOrders(allOrders.slice(0, 5));
                setStats({
                    total: ordRes.data.total ?? allOrders.length,
                    pending: allOrders.filter(o => o.status === 'pending').length,
                    completed: allOrders.filter(o => o.status === 'delivered').length,
                    spend: allOrders.reduce((s, o) => s + parseFloat(o.total_amount ?? 0), 0),
                });
                setWishCount(wishRes.data.length ?? 0);
            } catch { /* silently fail */ }
            finally { setLoading(false); }
        };
        load();
    }, []);

    return (
        <div className="space-y-6">
            {/* Greeting */}
            <div>
                <h1 className="text-2xl font-black text-gray-800 dark:text-white">
                    Good day, {user?.name?.split(' ')[0]} 👋
                </h1>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">Here's what's happening with your account.</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <StatCard to="/dashboard/orders" icon="solar:box-minimalistic-bold-duotone" label="Total Orders" value={stats.total} color="violet" />
                <StatCard to="/dashboard/orders" icon="solar:clock-circle-bold-duotone" label="Pending" value={stats.pending} color="amber" />
                <StatCard to="/dashboard/orders" icon="solar:check-circle-bold-duotone" label="Completed" value={stats.completed} color="emerald" />
                <StatCard to="/dashboard/wishlist" icon="solar:heart-bold-duotone" label="Wishlist" value={wishCount} color="rose" />
                <StatCard to="/dashboard/wallet" icon="solar:wallet-bold-duotone" label="Total Spent" value={`$${stats.spend.toFixed(2)}`} color="sky" />
            </div>

            {/* Points + Wallet row */}
            <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-2xl p-5 text-white shadow-lg shadow-violet-500/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-violet-200 uppercase tracking-widest mb-1">Loyalty Points</p>
                            <p className="text-4xl font-black">{(loyalty?.points ?? 0).toLocaleString()}</p>
                            <p className="text-sm text-violet-200 mt-1">≈ ${loyalty?.points_value?.toFixed(2) ?? '0.00'} value</p>
                        </div>
                        <Icon icon="solar:star-bold-duotone" className="w-14 h-14 text-white/20" />
                    </div>
                    <Link to="/dashboard/loyalty" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-violet-200 hover:text-white transition-colors">
                        View referral program <Icon icon="solar:arrow-right-linear" className="w-3.5 h-3.5" />
                    </Link>
                </div>
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-5 text-white shadow-lg shadow-emerald-500/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-emerald-100 uppercase tracking-widest mb-1">Wallet Balance</p>
                            <p className="text-4xl font-black">${wallet?.balance?.toFixed(2) ?? '0.00'}</p>
                            <p className="text-sm text-emerald-100 mt-1">Available to spend</p>
                        </div>
                        <Icon icon="solar:wallet-bold-duotone" className="w-14 h-14 text-white/20" />
                    </div>
                    <Link to="/dashboard/wallet" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-100 hover:text-white transition-colors">
                        Transaction history <Icon icon="solar:arrow-right-linear" className="w-3.5 h-3.5" />
                    </Link>
                </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-white/10">
                    <h2 className="font-bold text-gray-800 dark:text-white">Recent Orders</h2>
                    <Link to="/dashboard/orders" className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline">View all</Link>
                </div>
                {loading ? (
                    <div className="py-10 flex justify-center">
                        <div className="w-8 h-8 rounded-full border-4 border-violet-500 border-t-transparent animate-spin" />
                    </div>
                ) : orders.length === 0 ? (
                    <div className="py-12 flex flex-col items-center text-gray-400">
                        <Icon icon="solar:box-minimalistic-bold-duotone" className="w-12 h-12 mb-3 text-gray-200 dark:text-gray-600" />
                        <p className="font-semibold text-sm">No orders yet</p>
                        <Link to="/shop" className="mt-3 text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline">Start shopping</Link>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100 dark:divide-white/10">
                        {orders.map(order => (
                            <div key={order.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                <div>
                                    <p className="text-sm font-bold text-gray-800 dark:text-white">#{order.id}</p>
                                    <p className="text-xs text-gray-400 mt-0.5">{order.items_count ?? order.items?.length ?? 0} item(s) · {new Date(order.created_at).toLocaleDateString()}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-black text-gray-800 dark:text-white">${parseFloat(order.total_amount ?? 0).toFixed(2)}</span>
                                    <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${STATUS_STYLES[order.status] ?? STATUS_STYLES.pending}`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
