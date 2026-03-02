import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useUserDashboard } from '../../context/UserDashboardContext';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
    { path: '/dashboard', label: 'Overview', icon: 'solar:home-angle-bold-duotone', end: true },
    { path: '/dashboard/orders', label: 'My Orders', icon: 'solar:box-minimalistic-bold-duotone' },
    { path: '/dashboard/wishlist', label: 'Wishlist', icon: 'solar:heart-bold-duotone' },
    { path: '/dashboard/addresses', label: 'Addresses', icon: 'solar:map-point-bold-duotone' },
    { path: '/dashboard/wallet', label: 'Wallet', icon: 'solar:wallet-bold-duotone' },
    { path: '/dashboard/loyalty', label: 'Loyalty & Refs', icon: 'solar:gift-bold-duotone' },
    { path: '/dashboard/notifications', label: 'Notifications', icon: 'solar:bell-bold-duotone' },
    { path: '/dashboard/profile', label: 'Profile', icon: 'solar:user-circle-bold-duotone' },
];

export default function UserSidebar({ mobileOpen, onClose }) {
    const { user, wallet, loyalty, darkMode } = useUserDashboard();
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const sidebarContent = (
        <div className="flex flex-col h-full">
            {/* Brand */}
            <div className="px-6 py-5 border-b border-gray-100 dark:border-white/10">
                <NavLink to="/" className="flex items-center gap-2.5 group">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                        <Icon icon="solar:shop-bold" className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-black uppercase tracking-widest text-gray-800 dark:text-white">MaxMart</span>
                </NavLink>
            </div>

            {/* User mini-card */}
            {user && (
                <div className="px-4 py-4 mx-3 mt-4 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-900/30 dark:to-indigo-900/30 border border-violet-100 dark:border-violet-500/20">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-md flex-shrink-0">
                            {user.avatar
                                ? <img src={`/storage/${user.avatar}`} alt="" className="w-full h-full object-cover rounded-full" />
                                : user.name?.[0]?.toUpperCase()
                            }
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-bold text-gray-800 dark:text-white truncate">{user.name}</p>
                            <div className="flex items-center gap-1 mt-0.5">
                                <Icon icon="solar:star-bold" className="w-3 h-3 text-amber-400" />
                                <span className="text-[10px] font-black text-amber-600 dark:text-amber-400">{(loyalty?.points ?? 0).toLocaleString()} pts</span>
                            </div>
                        </div>
                    </div>
                    {wallet && (
                        <div className="mt-3 flex items-center justify-between text-xs">
                            <span className="text-gray-500 dark:text-gray-400 font-medium">Wallet</span>
                            <span className="font-black text-violet-600 dark:text-violet-400">${wallet.balance?.toFixed(2)}</span>
                        </div>
                    )}
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
                {NAV_ITEMS.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.end}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all group ${isActive
                                ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/25'
                                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white'
                            }`
                        }
                    >
                        <Icon icon={item.icon} className="w-5 h-5 flex-shrink-0" />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}
            <div className="px-3 py-4 border-t border-gray-100 dark:border-white/10">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-500 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-all"
                >
                    <Icon icon="solar:logout-3-bold" className="w-5 h-5" />
                    Sign Out
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop sidebar */}
            <aside className="hidden lg:flex w-64 flex-col h-screen sticky top-0 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-white/10 shadow-sm flex-shrink-0 overflow-hidden">
                {sidebarContent}
            </aside>

            {/* Mobile drawer overlay */}
            {mobileOpen && (
                <div className="lg:hidden fixed inset-0 z-50 flex">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
                    <aside className="relative w-72 h-full bg-white dark:bg-gray-900 shadow-2xl overflow-hidden z-10 flex flex-col">
                        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center">
                            <Icon icon="solar:close-bold" className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                        </button>
                        {sidebarContent}
                    </aside>
                </div>
            )}
        </>
    );
}
