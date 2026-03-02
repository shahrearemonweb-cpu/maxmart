import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header, Button, Badge } from '../components';
import { Icon } from '@iconify/react';

const StatCard = ({ label, value, change, icon, color = 'brand' }) => (
    <div className="bg-white p-6 rounded-[28px] border border-gray-100 shadow-sm group hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
        <div className="flex items-start justify-between mb-5">
            <div className={`w-12 h-12 rounded-2xl bg-${color === 'brand' ? '[var(--color-brand)]' : color}/10 flex items-center justify-center text-[var(--color-${color === 'brand' ? 'brand' : color})] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                <Icon icon={icon} className="w-6 h-6" />
            </div>
            {change !== undefined && (
                <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${change >= 0 ? 'text-emerald-500 bg-emerald-50' : 'text-rose-500 bg-rose-50'}`}>
                    <Icon icon={change >= 0 ? "solar:trend-up-bold" : "solar:trend-down-bold"} className="w-3 h-3" />
                    {Math.abs(change)}%
                </div>
            )}
        </div>
        <div className="space-y-1">
            <h3 className="text-3xl font-black tracking-tighter text-black tabular-nums">{value}</h3>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">{label}</p>
        </div>
    </div>
);

const BarChart = ({ data }) => {
    const max = Math.max(...data.map(d => d.value));
    return (
        <div className="flex items-end gap-3 h-48 px-2">
            {data.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                    <div className="relative w-full flex flex-col items-center">
                        <div
                            className="w-full max-w-[40px] rounded-2xl bg-gradient-to-t from-black to-gray-700 transition-all duration-1000 group-hover:shadow-[0_0_30px_rgba(0,0,0,0.1)] shadow-lg"
                            style={{ height: `${(d.value / max) * 100}%`, minHeight: '8px' }}
                        />
                        <div className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform duration-300 bg-black text-white px-3 py-1.5 rounded-xl text-[10px] font-black tracking-widest pointer-events-none z-10 shadow-2xl">
                            ${(d.value / 1000).toFixed(1)}K
                        </div>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">{d.label}</span>
                </div>
            ))}
        </div>
    );
};

const revenueData = [
    { label: 'Aug', value: 3200 }, { label: 'Sep', value: 4100 }, { label: 'Oct', value: 3800 },
    { label: 'Nov', value: 5200 }, { label: 'Dec', value: 6800 }, { label: 'Jan', value: 4900 },
    { label: 'Feb', value: 5600 },
];

const recentOrders = [
    { id: 'NXM-48291', product: 'Premium Wireless Headphones', customer: 'Michael T.', date: 'Feb 18', total: 249.99, status: 'processing' },
    { id: 'NXM-47103', product: 'Smart Watch Pro', customer: 'Sarah K.', date: 'Feb 17', total: 599.00, status: 'shipped' },
    { id: 'NXM-45892', product: 'Mechanical Keyboard', customer: 'James R.', date: 'Feb 16', total: 179.99, status: 'delivered' },
    { id: 'NXM-44210', product: 'Bluetooth Speaker', customer: 'Emma W.', date: 'Feb 15', total: 79.99, status: 'delivered' },
];

const statusBadge = (status) => {
    const map = { delivered: 'success', shipped: 'brand', processing: 'warning', cancelled: 'danger' };
    return <Badge variant={map[status] || 'default'}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
};

const VendorDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div className="flex min-h-screen bg-[var(--color-surface)]">
            {/* Sidebar */}
            <aside className="w-60 bg-[var(--color-card)] border-r border-[var(--color-border)] hidden lg:flex flex-col">
                <div className="p-5 border-b border-[var(--color-border)]">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-accent)] flex items-center justify-center text-white font-black text-sm">N</div>
                        <span className="font-black text-base">NexMart</span>
                    </Link>
                    <div className="mt-3 px-2 py-1.5 bg-[var(--color-brand)]/10 rounded-lg">
                        <p className="text-xs font-semibold text-[var(--color-brand)]">Vendor Dashboard</p>
                        <p className="text-xs text-[var(--color-text-muted)]">TechStore</p>
                    </div>
                </div>
                <nav className="p-4 flex-1 space-y-1">
                    {[
                        { id: 'overview', icon: 'solar:chart-2-bold-duotone', label: 'Overview' },
                        { id: 'orders', icon: 'solar:box-bold-duotone', label: 'Orders' },
                        { id: 'products', icon: 'solar:bag-bold-duotone', label: 'Products' },
                        { id: 'analytics', icon: 'solar:graph-bold-duotone', label: 'Analytics' },
                        { id: 'payouts', icon: 'solar:wallet-money-bold-duotone', label: 'Payouts' },
                        { id: 'settings', icon: 'solar:settings-bold-duotone', label: 'Settings' },
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full text-left flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[13px] font-bold transition-all duration-300 relative group ${activeTab === item.id ? 'bg-black text-white shadow-xl shadow-black/10' : 'text-gray-500 hover:bg-gray-50 hover:text-black'}`}
                        >
                            <Icon icon={item.icon} className={`w-5 h-5 transition-transform duration-500 ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                            <span className="flex-1">{item.label}</span>
                            {activeTab === item.id && (
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand)] animate-pulse" />
                            )}
                        </button>
                    ))}
                </nav>
                <div className="p-3 border-t border-[var(--color-border)]">
                    <Link to="/" className="flex items-center gap-2 px-3 py-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors">
                        <span>🏠</span> Back to Store
                    </Link>
                </div>
            </aside>

            {/* Main */}
            <div className="flex-1 flex flex-col">
                {/* Top Bar */}
                <header className="h-14 bg-[var(--color-card)] border-b border-[var(--color-border)] flex items-center justify-between px-6">
                    <h1 className="font-bold text-lg">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
                    <div className="flex items-center gap-3">
                        <Button variant="primary" size="sm">+ Add Product</Button>
                        <div className="w-8 h-8 rounded-full bg-[var(--color-brand)] flex items-center justify-center text-white font-bold text-sm">T</div>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 p-6 overflow-y-auto">
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            {/* KPI Strip */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                                <StatCard label="Total Revenue" value="$24,892" change={12.4} icon="solar:wallet-money-bold-duotone" color="emerald-500" />
                                <StatCard label="Total Orders" value="384" change={8.1} icon="solar:box-bold-duotone" />
                                <StatCard label="Avg. Order Value" value="$64.82" change={4.7} icon="solar:chart-bold-duotone" color="amber-500" />
                                <StatCard label="Active Items" value="124" icon="solar:bag-bold-duotone" color="indigo-500" />
                            </div>

                            {/* Revenue Chart */}
                            <div className="card p-6">
                                <div className="flex items-center justify-between mb-5">
                                    <h2 className="font-bold">Revenue (Last 7 months)</h2>
                                    <select className="input py-1.5 px-3 text-sm w-auto">
                                        <option>Last 7 months</option>
                                        <option>Last 12 months</option>
                                    </select>
                                </div>
                                <BarChart data={revenueData} />
                            </div>

                            {/* Recent Orders */}
                            <div className="card overflow-hidden">
                                <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)]">
                                    <h2 className="font-bold">Recent Orders</h2>
                                    <button className="text-sm text-[var(--color-brand)] hover:underline" onClick={() => setActiveTab('orders')}>View All</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="bg-[var(--color-surface)] text-[var(--color-text-muted)] text-xs">
                                                <th className="text-left px-5 py-3 font-semibold">Order ID</th>
                                                <th className="text-left px-5 py-3 font-semibold">Product</th>
                                                <th className="text-left px-5 py-3 font-semibold">Customer</th>
                                                <th className="text-left px-5 py-3 font-semibold">Date</th>
                                                <th className="text-right px-5 py-3 font-semibold">Total</th>
                                                <th className="text-center px-5 py-3 font-semibold">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-[var(--color-border)]">
                                            {recentOrders.map(order => (
                                                <tr key={order.id} className="hover:bg-[var(--color-surface)] transition-colors">
                                                    <td className="px-5 py-4 font-mono text-[var(--color-brand)] font-medium">{order.id}</td>
                                                    <td className="px-5 py-4 max-w-[160px] truncate">{order.product}</td>
                                                    <td className="px-5 py-4 text-[var(--color-text-muted)]">{order.customer}</td>
                                                    <td className="px-5 py-4 text-[var(--color-text-muted)]">{order.date}</td>
                                                    <td className="px-5 py-4 text-right font-bold">${order.total}</td>
                                                    <td className="px-5 py-4 text-center">{statusBadge(order.status)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab !== 'overview' && (
                        <div className="flex items-center justify-center h-64">
                            <div className="text-center">
                                <div className="text-4xl mb-3">🔧</div>
                                <h3 className="text-xl font-semibold mb-1">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h3>
                                <p className="text-[var(--color-text-muted)]">This section is coming soon.</p>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default VendorDashboard;
