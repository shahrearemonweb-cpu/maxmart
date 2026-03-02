import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useVendorDashboard } from '../../../context/VendorDashboardContext';

export default function VendorSidebar({ onNavigate, isMobile }) {
    const location = useLocation();
    const { vendor } = useVendorDashboard();

    const navigation = [
        { name: 'Overview', path: '/vendor', icon: 'solar:widget-add-bold-duotone' },
        { name: 'Products', path: '/vendor/products', icon: 'solar:box-bold-duotone' },
        { name: 'Orders', path: '/vendor/orders', icon: 'solar:cart-large-bold-duotone' },
        { name: 'Financials', path: '/vendor/financials', icon: 'solar:wallet-money-bold-duotone' },
        { name: 'Reviews', path: '/vendor/reviews', icon: 'solar:star-bold-duotone' },
        { name: 'Analytics', path: '/vendor/analytics', icon: 'solar:chart-square-bold-duotone' },
        { name: 'Coupons', path: '/vendor/coupons', icon: 'solar:ticket-sale-bold-duotone' },
        { name: 'Settings', path: '/vendor/settings', icon: 'solar:settings-bold-duotone' },
    ];

    const handleNav = () => {
        if (onNavigate) onNavigate();
    };

    return (
        <aside className={`h-full flex flex-col transition-all duration-500 ${isMobile ? 'w-full bg-white dark:bg-gray-901' : 'w-72 bg-white/70 dark:bg-gray-900/70 backdrop-blur-2xl border-r border-gray-200/50 dark:border-gray-800/50'}`}>
            {/* Logo Section */}
            <div className="h-24 flex items-center px-8">
                <Link to="/vendor" onClick={handleNav} className="flex items-center gap-3 transition-transform hover:scale-105 active:scale-95">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                        <Icon icon="solar:shop-bold-duotone" className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-black tracking-tight text-gray-900 dark:text-white uppercase">Vendor Elite</span>
                        <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Premium Portal</span>
                    </div>
                </Link>
            </div>

            {/* Vendor Quick Profile */}
            <div className="px-6 mb-8">
                <div className="p-4 rounded-[24px] bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 font-black">
                        {vendor?.shop_name?.charAt(0) || 'V'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-black text-gray-900 dark:text-white truncate uppercase">{vendor?.shop_name}</p>
                        <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 truncate">ID: {vendor?.id?.toString().padStart(4, '0')}</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar pb-8">
                <p className="px-4 text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-4">Main Navigation</p>
                {navigation.map((item) => {
                    const isActive = location.pathname === item.path || (item.path !== '/vendor' && location.pathname.startsWith(item.path));
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            onClick={handleNav}
                            className={`flex items-center gap-4 px-4 py-3.5 rounded-[18px] text-[11px] font-black uppercase tracking-wider transition-all duration-300 group relative ${isActive
                                ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/20'
                                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}
                        >
                            <Icon
                                icon={item.icon}
                                className={`w-5 h-5 transition-transform duration-500 ${isActive ? 'scale-110' : 'group-hover:scale-110 group-hover:-rotate-6'}`}
                            />
                            {item.name}
                            {isActive && <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer Status */}
            <div className="p-6">
                <div className="p-4 rounded-[22px] bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Store Online</span>
                    </div>
                    <Icon icon="solar:shield-check-bold" className="w-4 h-4 text-emerald-500" />
                </div>
            </div>
        </aside>
    );
}

