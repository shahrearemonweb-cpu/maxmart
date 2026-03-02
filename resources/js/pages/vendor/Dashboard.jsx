import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import StatCard from '../../components/vendor/ui/StatCard';
import { useVendorDashboard } from '../../context/VendorDashboardContext';
import { Icon } from '@iconify/react';

export default function Dashboard() {
    const { vendor } = useVendorDashboard();
    const [stats, setStats] = useState({
        total_products: 0,
        total_orders: 0,
        total_sales: '0.00',
        recent_orders: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const res = await api.get('/api/v1/vendor/dashboard');
                setStats(res.data);
            } catch (err) {
                console.error("Failed fetching dashboard", err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
                <div className="w-12 h-12 rounded-2xl border-4 border-emerald-500 border-t-transparent animate-spin mb-4" />
                <p className="text-sm font-black text-gray-400 uppercase tracking-widest animate-pulse">Syncing Portal Data...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 animate-fade-in-up pb-20">
            {/* Page Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2">Welcome, {vendor?.shop_name}</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Your store is performing <span className="text-emerald-500 font-bold">12% better</span> than last week.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="px-6 py-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[11px] font-black uppercase tracking-widest text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all">
                        Download Report
                    </button>
                    <Link to="/vendor/products/create" className="px-6 py-3 rounded-2xl bg-emerald-500 text-white text-[11px] font-black uppercase tracking-widest hover:bg-emerald-600 shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2">
                        <Icon icon="solar:add-circle-bold" className="w-4 h-4" /> Add Product
                    </Link>
                </div>
            </div>

            {/* Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value={`$${parseFloat(stats.total_sales).toFixed(2)}`}
                    icon="solar:wallet-money-bold-duotone"
                    trend="12.5"
                    trendUp={true}
                    color="emerald"
                />
                <StatCard
                    title="Total Orders"
                    value={stats.total_orders}
                    icon="solar:cart-large-bold-duotone"
                    trend="4.2"
                    trendUp={true}
                    color="sky"
                />
                <StatCard
                    title="Active Products"
                    value={stats.total_products}
                    icon="solar:box-bold-duotone"
                    trend="1.5"
                    trendUp={false}
                    color="amber"
                />
                <StatCard
                    title="Store Rating"
                    value="4.9"
                    icon="solar:star-bold-duotone"
                    trend="0.5"
                    trendUp={true}
                    color="rose"
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Recent Orders Table */}
                <div className="lg:col-span-2">
                    <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[32px] overflow-hidden shadow-sm">
                        <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-700/50 flex items-center justify-between">
                            <h2 className="text-lg font-black text-gray-900 dark:text-white tracking-tighter uppercase">Recent Transactions</h2>
                            <Link to="/vendor/orders" className="text-[10px] font-black text-emerald-500 uppercase tracking-widest hover:underline">View All</Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50/50 dark:bg-gray-800/20 border-b border-gray-100 dark:border-gray-700/50">
                                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Order ID</th>
                                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Customer</th>
                                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Earning</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                                    {stats.recent_orders.length === 0 ? (
                                        <tr><td colSpan="4" className="px-8 py-14 text-center">
                                            <div className="flex flex-col items-center justify-center gap-4 opacity-30">
                                                <Icon icon="solar:cart-large-linear" className="w-12 h-12" />
                                                <p className="text-sm font-black uppercase tracking-widest text-gray-500">No orders yet. When customers purchase your products, they'll appear here.</p>
                                            </div>
                                        </td></tr>
                                    ) : (
                                        stats.recent_orders.map(orderItem => {
                                            const orderStatus = orderItem.order?.status || 'pending';
                                            const statusConfig = {
                                                pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
                                                processing: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
                                                shipped: 'bg-sky-500/10 text-sky-500 border-sky-500/20',
                                                delivered: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
                                                completed: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
                                                cancelled: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
                                            };
                                            return (
                                                <tr key={orderItem.id} className="group hover:bg-gray-50/50 dark:hover:bg-gray-700/20 transition-colors">
                                                    <td className="px-8 py-5">
                                                        <span className="font-mono font-bold text-emerald-500">#{orderItem.order?.order_number || orderItem.order_id}</span>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-[10px] font-black text-gray-600 dark:text-gray-300">
                                                                {orderItem.order?.user?.name?.charAt(0) || 'G'}
                                                            </div>
                                                            <div className="flex flex-col">
                                                                <span className="text-xs font-black text-gray-900 dark:text-white">{orderItem.order?.user?.name || 'Guest User'}</span>
                                                                <span className="text-[10px] text-gray-400 font-bold uppercase">{new Date(orderItem.created_at || Date.now()).toLocaleDateString()}</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${statusConfig[orderStatus] || statusConfig.pending}`}>
                                                            {orderStatus}
                                                        </span>
                                                    </td>
                                                    <td className="px-8 py-5 text-right font-black text-sm text-gray-900 dark:text-white">
                                                        ${parseFloat(orderItem.vendor_earning || 0).toFixed(2)}
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Column: Quick Actions & Ads */}
                <div className="space-y-6">
                    {/* Activity Feed / Health */}
                    <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-[32px] p-8 text-white relative overflow-hidden shadow-xl shadow-emerald-500/20 group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-white/20 transition-all duration-700" />
                        <Icon icon="solar:shield-check-bold-duotone" className="w-12 h-12 mb-6 opacity-80" />
                        <h3 className="text-xl font-black tracking-tighter mb-2">Store Health: Elite</h3>
                        <p className="text-sm text-emerald-50 font-medium mb-6 leading-relaxed opacity-80">Your fulfillment rate is at 99.8%. Keep up the excellent work to remain a Top-Rated Vendor.</p>
                        <Link to="/vendor/settings" className="block w-full py-3 bg-white text-emerald-600 text-center text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-[1.02] shadow-lg transition-all active:scale-95">
                            View Profile Strength
                        </Link>
                    </div>

                    {/* Quick Actions Card */}
                    <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[32px] p-6 shadow-sm">
                        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-6 px-2 italic">Quick Shortcuts</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { name: 'Support', icon: 'solar:chat-round-dots-bold-duotone', color: 'bg-emerald-500/10 text-emerald-500', to: '/vendor/settings', badge: null },
                                { name: 'Promote', icon: 'solar:fire-bold-duotone', color: 'bg-amber-500/10 text-amber-500', to: '/vendor/coupons', badge: null },
                                { name: 'Analytics', icon: 'solar:chart-square-bold-duotone', color: 'bg-sky-500/10 text-sky-500', to: '/vendor/analytics', badge: null },
                                { name: 'Coupons', icon: 'solar:ticket-bold-duotone', color: 'bg-rose-500/10 text-rose-500', to: '/vendor/coupons', badge: null },
                            ].map(action => (
                                <Link key={action.name} to={action.to} className="flex flex-col items-center gap-3 p-4 rounded-[24px] bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 hover:border-emerald-500/30 transition-all group">
                                    <div className={`w-10 h-10 rounded-xl ${action.color} flex items-center justify-center shadow-lg transition-all group-hover:scale-110 group-hover:rotate-6`}>
                                        <Icon icon={action.icon} className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-black text-gray-700 dark:text-gray-200 uppercase tracking-widest">{action.name}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

