import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';

const COLORS = ['#10B981', '#818CF8', '#FBBF24', '#F43F5E'];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-[#050505]/95 border border-white/10 p-4 rounded-2xl shadow-2xl">
                <p className="text-[10px] uppercase font-black tracking-widest text-white/50 mb-2">{label}</p>
                {payload.map((p, i) => (
                    <p key={i} className="text-lg font-black" style={{ color: p.color }}>
                        {p.name === 'revenue' ? '$' : ''}{Number(p.value).toLocaleString()}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function VendorAnalytics() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [range, setRange] = useState('7d');

    useEffect(() => {
        const generateMockData = () => {
            const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
            const revenueChart = Array.from({ length: days }, (_, i) => {
                const d = new Date();
                d.setDate(d.getDate() - (days - 1 - i));
                return {
                    name: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                    revenue: Math.floor(Math.random() * 3000 + 500),
                    orders: Math.floor(Math.random() * 20 + 5),
                };
            });

            const topProducts = [
                { name: 'Premium Headphones', sales: 145, revenue: 14500 },
                { name: 'Smart Watch Ultra', sales: 98, revenue: 19600 },
                { name: 'Laptop Stand Pro', sales: 87, revenue: 4350 },
                { name: 'USB-C Hub Elite', sales: 72, revenue: 2880 },
                { name: 'Mechanical Keyboard', sales: 54, revenue: 5400 },
            ];

            const statusBreakdown = [
                { name: 'Delivered', value: 68 },
                { name: 'Processing', value: 18 },
                { name: 'Pending', value: 10 },
                { name: 'Cancelled', value: 4 },
            ];

            const totalRev = revenueChart.reduce((s, d) => s + d.revenue, 0);
            const totalOrd = revenueChart.reduce((s, d) => s + d.orders, 0);

            setData({ revenueChart, topProducts, statusBreakdown, totalRevenue: totalRev, totalOrders: totalOrd, avgOrder: Math.round(totalRev / totalOrd), conversionRate: (Math.random() * 3 + 2).toFixed(1) });
            setLoading(false);
        };

        setLoading(true);
        setTimeout(generateMockData, 500);
    }, [range]);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-2xl border-4 border-indigo-500 border-t-transparent animate-spin mb-4" />
                <p className="text-sm font-black text-white/30 uppercase tracking-widest">Compiling Analytics Matrix...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-20 animate-fade-in-up">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Performance <span className="text-indigo-400">Analytics</span></h1>
                    <p className="text-white/40 font-medium italic mt-1">Comprehensive store intelligence and data insights.</p>
                </div>
                <div className="flex gap-2 bg-[#0A0A0A] border border-white/5 rounded-2xl p-1.5 shadow-xl">
                    {['7d', '30d', '90d'].map(r => (
                        <button
                            key={r}
                            onClick={() => setRange(r)}
                            className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${range === r ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'text-white/30 hover:text-white/60'}`}
                        >
                            {r === '7d' ? '7 Days' : r === '30d' ? '30 Days' : '90 Days'}
                        </button>
                    ))}
                </div>
            </div>

            {/* KPI Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Revenue', value: `$${data.totalRevenue.toLocaleString()}`, icon: 'solar:wallet-money-bold-duotone', color: 'emerald', change: '+12.5%' },
                    { label: 'Total Orders', value: data.totalOrders, icon: 'solar:cart-large-bold-duotone', color: 'indigo', change: '+4.2%' },
                    { label: 'Avg Order Value', value: `$${data.avgOrder}`, icon: 'solar:graph-new-bold-duotone', color: 'amber', change: '+1.5%' },
                    { label: 'Conversion Rate', value: `${data.conversionRate}%`, icon: 'solar:medal-ribbons-bold-duotone', color: 'rose', change: '+0.3%' },
                ].map(card => (
                    <div key={card.label} className={`bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-6 shadow-xl group hover:border-${card.color}-500/20 transition-colors relative overflow-hidden`}>
                        <div className={`absolute -right-8 -top-8 w-24 h-24 bg-${card.color}-500 opacity-5 blur-[40px] rounded-full`} />
                        <div className={`w-10 h-10 rounded-xl bg-${card.color}-500/10 text-${card.color}-500 flex items-center justify-center mb-4`}>
                            <Icon icon={card.icon} className="w-5 h-5" />
                        </div>
                        <p className="text-3xl font-black text-white tracking-tighter">{card.value}</p>
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mt-1">{card.label}</p>
                        <span className="absolute top-5 right-5 text-[9px] font-black text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-lg border border-emerald-400/20">{card.change}</span>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-8 shadow-xl overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-full h-40 bg-gradient-to-b from-indigo-500/5 to-transparent blur-[100px] pointer-events-none" />
                    <div className="mb-8 relative z-10">
                        <h2 className="text-xl font-black text-white italic tracking-tighter">Revenue <span className="text-indigo-400">Velocity</span></h2>
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/30">HISTORICAL PERFORMANCE</p>
                    </div>
                    <div className="h-[300px] relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.revenueChart} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="vendorRevGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#818CF8" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#818CF8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                                <XAxis dataKey="name" stroke="rgba(255,255,255,0.1)" fontSize={9} tickLine={false} axisLine={false} dy={8} />
                                <YAxis stroke="rgba(255,255,255,0.1)" fontSize={9} tickLine={false} axisLine={false} tickFormatter={v => `$${v / 1000}k`} />
                                <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.05)', strokeWidth: 1 }} />
                                <Area type="monotone" dataKey="revenue" stroke="#818CF8" strokeWidth={3} fill="url(#vendorRevGrad)" activeDot={{ r: 6, fill: '#818CF8', stroke: '#000', strokeWidth: 2 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Order Status Pie */}
                <div className="bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-8 shadow-xl">
                    <div className="mb-6">
                        <h2 className="text-xl font-black text-white italic tracking-tighter">Order <span className="text-emerald-400">Distribution</span></h2>
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/30">STATUS BREAKDOWN</p>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={data.statusBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                                    {data.statusBreakdown.map((entry, idx) => (
                                        <Cell key={idx} fill={COLORS[idx]} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(val) => [`${val}%`, '']} contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '11px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-3 mt-4">
                        {data.statusBreakdown.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                                    <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">{item.name}</span>
                                </div>
                                <span className="text-[10px] font-black text-white">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Top Products */}
            <div className="bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-8 shadow-xl">
                <div className="mb-8">
                    <h2 className="text-xl font-black text-white italic tracking-tighter">Top <span className="text-amber-400">Products</span></h2>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/30">SALES PERFORMANCE MATRIX</p>
                </div>
                <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data.topProducts} margin={{ top: 5, right: 5, left: -25, bottom: 0 }} barSize={28}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                            <XAxis dataKey="name" stroke="rgba(255,255,255,0.1)" fontSize={9} tickLine={false} axisLine={false} dy={8} />
                            <YAxis stroke="rgba(255,255,255,0.1)" fontSize={9} tickLine={false} axisLine={false} />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                            <Bar dataKey="sales" fill="#FBBF24" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
