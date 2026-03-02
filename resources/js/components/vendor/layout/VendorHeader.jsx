import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useVendorAuth } from '../../../context/VendorAuthContext';
import { useVendorDashboard } from '../../../context/VendorDashboardContext';

export default function VendorHeader({ onMenuClick }) {
    const { logout } = useVendorAuth();
    const { vendor, darkMode, toggleDark } = useVendorDashboard();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    return (
        <header className="h-20 bg-white/70 dark:bg-gray-901/70 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-40">
            {/* Left side: Mobile Toggle & Title */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
                >
                    <Icon icon="solar:hamburger-menu-linear" className="w-6 h-6" />
                </button>
                <div className="hidden sm:block">
                    <h1 className="text-xl font-black text-gray-900 dark:text-white tracking-tight uppercase">Portal Overview</h1>
                    <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-0.5">Control Center</p>
                </div>
            </div>

            {/* Right side: Actions & Profile */}
            <div className="flex items-center gap-3 sm:gap-6">
                {/* Stats Widget */}
                <div className="hidden md:flex items-center gap-6 px-6 py-2 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50">
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Available Balance</span>
                        <span className="text-sm font-black text-gray-900 dark:text-white">${parseFloat(vendor?.balance || 0).toFixed(2)}</span>
                    </div>
                    <div className="w-px h-8 bg-gray-200 dark:bg-gray-700/50" />
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Total Sales</span>
                        <span className="text-sm font-black text-emerald-500">$---.--</span>
                    </div>
                </div>

                {/* Theme Toggle */}
                <button
                    onClick={toggleDark}
                    className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
                >
                    <Icon icon={darkMode ? "solar:sun-2-bold-duotone" : "solar:moon-bold-duotone"} className="w-6 h-6" />
                </button>

                {/* Notifications */}
                <button className="relative w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all">
                    <Icon icon="solar:bell-bold-duotone" className="w-6 h-6" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900" />
                </button>

                {/* Profile Menu */}
                <div className="relative">
                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="flex items-center gap-3 p-1 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 hover:border-emerald-500/30 transition-all group"
                    >
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-xs shadow-lg shadow-emerald-500/20">
                            {vendor?.shop_name?.charAt(0) || 'V'}
                        </div>
                        <Icon icon="solar:alt-arrow-down-linear" className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {dropdownOpen && (
                        <>
                            <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                            <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[24px] shadow-2xl py-3 z-50 animate-fade-in-up">
                                <div className="px-5 py-3 border-b border-gray-50 dark:border-gray-700/50 mb-2">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Portal Access</p>
                                    <p className="text-sm font-black text-gray-900 dark:text-white truncate uppercase">{vendor?.shop_name}</p>
                                </div>

                                <Link to="/vendor/settings" className="w-full flex items-center gap-3 px-5 py-3 text-xs font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-emerald-500 transition-all">
                                    <Icon icon="solar:user-circle-linear" className="w-5 h-5" /> Account Profile
                                </Link>
                                <Link to="/vendor/settings" className="w-full flex items-center gap-3 px-5 py-3 text-xs font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-emerald-500 transition-all">
                                    <Icon icon="solar:settings-linear" className="w-5 h-5" /> Store Settings
                                </Link>

                                <div className="h-px bg-gray-50 dark:bg-gray-700/50 my-2 mx-5" />

                                <button
                                    onClick={logout}
                                    className="w-full flex items-center gap-3 px-5 py-3 text-xs font-black text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all uppercase tracking-widest"
                                >
                                    <Icon icon="solar:logout-2-bold-duotone" className="w-5 h-5" /> Terminate Session
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}

