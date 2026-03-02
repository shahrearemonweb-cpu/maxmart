import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const response = await api.get('/api/v1/admin/dashboard');
                setData(response.data.data);
            } catch (error) {
                console.error("Failed to fetch admin dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:pie-chart-3-bold-duotone" className="w-20 h-20 text-indigo-500/20 animate-spin-slow mb-8" />
                <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent w-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-500/40 mt-8 italic">Initializing Global Matrix...</p>
            </div>
        );
    }

    if (!data) return null;

    const { metrics, revenueChart, recentOrders, topVendors } = data;

    const metricCards = [
        {
            title: 'Gross Ecosystem Revenue',
            value: `$${Number(metrics.totalRevenue).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            icon: 'solar:wallet-money-bold-duotone',
            color: 'emerald',
            trend: `${metrics.trends?.revenue > 0 ? '+' : ''}${metrics.trends?.revenue}%`,
            subtext: 'All-time processed'
        },
        {
            title: 'Active Network Entities',
            value: metrics.totalUsers.toLocaleString(),
            icon: 'solar:users-group-two-rounded-bold-duotone',
            color: 'cyan',
            trend: `${metrics.trends?.users > 0 ? '+' : ''}${metrics.trends?.users}%`,
            subtext: 'Registered Consumers'
        },
        {
            title: 'Platform Merchants',
            value: metrics.totalVendors.toLocaleString(),
            icon: 'solar:shop-bold-duotone',
            color: 'indigo',
            trend: 'STABLE',
            subtext: 'Approved Vendors'
        },
        {
            title: 'Global Order Volume',
            value: metrics.totalOrders.toLocaleString(),
            icon: 'solar:cart-large-bold-duotone',
            color: 'rose',
            trend: `${metrics.trends?.orders > 0 ? '+' : ''}${metrics.trends?.orders}%`,
            subtext: 'Total Transactions'
        },
    ];

    const alerts = [
        { label: 'Pending Payouts', value: metrics.pendingWithdrawals, icon: 'solar:card-2-bold-duotone', color: 'amber', path: '/admin/finance' },
        { label: 'Orders Processing', value: metrics.pendingOrders, icon: 'solar:box-minimalistic-bold-duotone', color: 'rose', path: '/admin/orders' },
        { label: 'Active Promotions', value: metrics.activeCoupons, icon: 'solar:ticket-sale-bold-duotone', color: 'fuchsia', path: '/admin/coupons' },
    ];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#050505]/90 border border-white/10 p-4 rounded-2xl shadow-2xl backdrop-blur-xl">
                    <p className="text-[10px] uppercase font-black tracking-widest text-white/50 mb-2">{label}</p>
                    <p className="text-xl font-black text-indigo-400">
                        ${Number(payload[0].value).toLocaleString()}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 pb-32">

            {/* Header Matrix Section */}
            <div className="relative bg-[#0A0A0A] border border-white/5 rounded-[3rem] p-10 overflow-hidden shadow-2xl">
                <div className="absolute -right-20 -top-20 w-96 h-96 bg-indigo-500 opacity-5 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-cyan-500 opacity-5 blur-[120px] rounded-full pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[9px] font-black uppercase tracking-[0.3em] flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                CORE_SYSTEMS_ONLINE
                            </span>
                            <span className="text-[10px] font-mono text-white/30 tracking-widest uppercase">
                                {currentTime.toLocaleTimeString('en-US', { hour12: false })} UTC
                            </span>
                        </div>
                        <h1 className="text-5xl font-black text-white tracking-tighter italic uppercase drop-shadow-lg">
                            System <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-cyan-400">Overview</span>
                        </h1>
                        <p className="text-xs text-white/40 uppercase font-black tracking-[0.3em] italic">Real-time aggregate data matrix & administrative intelligence.</p>
                    </div>

                    <div className="flex gap-4">
                        {alerts.map((alert, idx) => (
                            <Link
                                key={idx}
                                to={alert.path}
                                className={`flex flex-col items-center justify-center bg-white/[0.02] border border-white/5 hover:border-${alert.color}-500/30 rounded-3xl p-4 min-w-[120px] transition-all group hover:-translate-y-1 shadow-xl relative overflow-hidden`}
                            >
                                <div className={`w-8 h-8 rounded-xl bg-${alert.color}-500/10 text-${alert.color}-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                                    <Icon icon={alert.icon} className="w-4 h-4" />
                                </div>
                                <span className="text-2xl font-black text-white drop-shadow-md">{alert.value}</span>
                                <span className="text-[8px] font-black text-white/40 tracking-widest uppercase mt-1 text-center leading-tight">
                                    {alert.label.split(' ')[0]}<br />{alert.label.split(' ')[1]}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Core Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {metricCards.map((card, index) => (
                    <div key={index} className="bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-8 relative overflow-hidden group hover:bg-[#111] transition-colors shadow-2xl">
                        <div className={`absolute -right-16 -top-16 w-48 h-48 bg-${card.color}-500 opacity-5 group-hover:opacity-10 blur-[60px] rounded-full transition-opacity duration-700`} />

                        <div className="flex justify-between items-start mb-6 relative z-10">
                            <div className={`w-14 h-14 rounded-2xl bg-${card.color}-500/10 border border-${card.color}-500/20 flex items-center justify-center text-${card.color}-400 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(var(--color-${card.color}-500),0.1)]`}>
                                <Icon icon={card.icon} className="w-7 h-7" />
                            </div>
                            <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border border-white/10 
                                ${card.trend.includes('+') ? 'text-emerald-400 bg-emerald-400/5 border-emerald-400/20' :
                                    card.trend === 'STABLE' ? 'text-cyan-400 bg-cyan-400/5 border-cyan-400/20' :
                                        'text-rose-400 bg-rose-400/5 border-rose-400/20'}`}>
                                {card.trend}
                            </span>
                        </div>

                        <div className="relative z-10 space-y-2">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">{card.title}</h3>
                            <p className="text-4xl font-black text-white tracking-tighter drop-shadow-md">{card.value}</p>
                            <p className="text-[9px] text-white/20 uppercase tracking-widest font-mono pt-2">{card.subtext}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Analytics & Layout Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                {/* Revenue Analytics Chart */}
                <div className="xl:col-span-2 bg-[#0A0A0A] border border-white/5 rounded-[3rem] p-8 lg:p-10 shadow-2xl relative overflow-hidden flex flex-col group">
                    <div className="absolute top-0 right-0 w-full h-[300px] bg-gradient-to-b from-indigo-500/5 to-transparent blur-[100px] pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 relative z-10 gap-6">
                        <div>
                            <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter drop-shadow-md">Revenue <span className="text-indigo-400">Velocity</span></h2>
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mt-1">7-DAY HISTORICAL PERFORMANCE MATRIX</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40">
                                <span className="w-3 h-3 rounded bg-indigo-500/20 border border-indigo-500/50"></span>
                                Gross Income
                            </div>
                        </div>
                    </div>

                    <div className="flex-grow min-h-[400px] relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={[...revenueChart].reverse()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#818CF8" stopOpacity={0.4} />
                                        <stop offset="50%" stopColor="#818CF8" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#818CF8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    stroke="rgba(255,255,255,0.1)"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    stroke="rgba(255,255,255,0.1)"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                    dx={-10}
                                    tickFormatter={(value) => `$${value / 1000}k`}
                                />
                                <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '5 5' }} />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#818CF8"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                    activeDot={{ r: 8, fill: '#818CF8', stroke: '#000', strokeWidth: 2, className: 'drop-shadow-[0_0_10px_rgba(129,140,248,0.8)]' }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Right Side Column */}
                <div className="space-y-8 flex flex-col">

                    {/* Top Vendors Leaderboard */}
                    <div className="bg-[#0A0A0A] border border-white/5 rounded-[3rem] p-8 shadow-2xl flex-grow">
                        <div className="flex justify-between items-center mb-8 pb-6 border-b border-white/5">
                            <div>
                                <h2 className="text-xl font-black text-white uppercase italic tracking-tighter">Elite <span className="text-amber-400">Merchants</span></h2>
                                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30 mt-1">TOP PERFORMANCE INDEX</p>
                            </div>
                            <Icon icon="solar:crown-star-bold-duotone" className="w-8 h-8 text-amber-500/40" />
                        </div>

                        <div className="space-y-6">
                            {topVendors.length > 0 ? topVendors.map((vendor, index) => (
                                <div key={vendor.id} className="group relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl -m-2 p-2 pointer-events-none" />

                                    <div className="flex items-center gap-5 relative z-10">
                                        <div className="relative">
                                            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex-shrink-0 group-hover:border-amber-500/30 transition-colors shadow-lg">
                                                {vendor.logo ? (
                                                    <img src={`/storage/${vendor.logo}`} alt={vendor.shop_name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center font-black text-white/30 text-xl">
                                                        {vendor.shop_name?.charAt(0) || 'V'}
                                                    </div>
                                                )}
                                            </div>
                                            {index < 3 && (
                                                <div className={`absolute -bottom-2 -right-2 w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black border shadow-lg
                                                    ${index === 0 ? 'bg-yellow-500 text-black border-yellow-400' :
                                                        index === 1 ? 'bg-slate-300 text-black border-slate-200' :
                                                            'bg-amber-700 text-white border-amber-600'}`}>
                                                    #{index + 1}
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-black text-white truncate uppercase italic tracking-tight group-hover:text-amber-400 transition-colors">{vendor.shop_name}</p>
                                            <p className="text-[10px] text-white/40 uppercase tracking-widest font-mono mt-1">{vendor.products_count} ITEMS DEPLOYED</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-black text-emerald-400">${Number(vendor.total_revenue).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</p>
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-10 opacity-30">
                                    <Icon icon="solar:ghost-bold-duotone" className="w-12 h-12 mx-auto mb-3" />
                                    <p className="text-[10px] font-black uppercase tracking-widest">No benchmark data available</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Live Action Feed (Recent Orders) */}
                    <div className="bg-[#0A0A0A] border border-white/5 rounded-[3rem] p-8 shadow-2xl overflow-hidden relative group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 opacity-0 group-hover:opacity-5 blur-[60px] rounded-full transition-opacity" />

                        <div className="flex justify-between items-center mb-6 relative z-10">
                            <h2 className="text-sm font-black text-white uppercase italic tracking-tighter flex items-center gap-2">
                                <Icon icon="solar:radar-bold-duotone" className="w-5 h-5 text-cyan-500 animate-pulse" />
                                Live Network Feed
                            </h2>
                            <Link to="/admin/orders" className="text-[9px] font-black tracking-widest uppercase text-cyan-400 hover:text-cyan-300">View All</Link>
                        </div>

                        <div className="space-y-1 relative z-10 mx-[-32px] px-8">
                            {recentOrders.length > 0 ? recentOrders.map((order) => (
                                <div key={order.id} className="py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] px-4 -mx-4 rounded-xl transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
                                            <span className="text-xs font-black text-white uppercase tracking-tight">{order.order_number}</span>
                                        </div>
                                        <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest border 
                                            ${order.status === 'pending' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                                order.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                                                    'bg-white/5 text-white/50 border-white/10'}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-end pl-5">
                                        <span className="text-[10px] text-white/40 tracking-widest font-mono truncate max-w-[120px]">
                                            {order.user?.name || 'GUEST_USER'}
                                        </span>
                                        <span className="text-xs font-bold text-white">${Number(order.total_amount).toLocaleString()}</span>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-[10px] font-black uppercase tracking-widest text-white/20 text-center py-4">No recent activity detected</p>
                            )}
                        </div>
                    </div>

                </div>
            </div>

            <div className="pt-10 flex justify-center pb-6">
                <p className="text-[9px] font-black uppercase tracking-[1em] text-white/10 italic">SYSTEM_TELEMETRY_ONLINE // OS:NEXMART // V.2.5</p>
            </div>
        </div>
    );
};

export default AdminDashboard;
