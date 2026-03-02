import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useUserDashboard } from '../../context/UserDashboardContext';
import { useAuth } from '../../context/AuthContext';

export default function UserTopNav({ onMenuToggle }) {
    const { user, wallet, loyalty, darkMode, toggleDark } = useUserDashboard();
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-white/10 flex items-center px-4 lg:px-6 gap-4 sticky top-0 z-30 shadow-sm">
            {/* Mobile menu toggle */}
            <button
                onClick={onMenuToggle}
                className="lg:hidden w-9 h-9 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
            >
                <Icon icon="solar:hamburger-menu-bold" className="w-5 h-5" />
            </button>

            {/* Page title slot (spacer) */}
            <div className="flex-1" />

            {/* Quick stats pills */}
            <div className="hidden sm:flex items-center gap-2">
                {wallet && (
                    <Link to="/dashboard/wallet" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-50 dark:bg-violet-900/30 border border-violet-100 dark:border-violet-500/20 text-xs font-bold text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/50 transition-colors">
                        <Icon icon="solar:wallet-bold-duotone" className="w-3.5 h-3.5" />
                        ${wallet.balance?.toFixed(2) ?? '0.00'}
                    </Link>
                )}
                {loyalty && (
                    <Link to="/dashboard/loyalty" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 border border-amber-100 dark:border-amber-500/20 text-xs font-bold text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors">
                        <Icon icon="solar:star-bold-duotone" className="w-3.5 h-3.5" />
                        {(loyalty.points ?? 0).toLocaleString()} pts
                    </Link>
                )}
            </div>

            {/* Dark mode toggle */}
            <button
                onClick={toggleDark}
                className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-600 dark:text-yellow-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
                title={darkMode ? 'Switch to Light' : 'Switch to Dark'}
            >
                <Icon icon={darkMode ? 'solar:sun-bold-duotone' : 'solar:moon-bold-duotone'} className="w-4.5 h-4.5" />
            </button>

            {/* Profile dropdown */}
            <div className="relative">
                <button
                    onClick={() => setDropdownOpen(d => !d)}
                    className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-black shadow-md overflow-hidden flex-shrink-0">
                        {user?.avatar
                            ? <img src={`/storage/${user.avatar}`} alt="" className="w-full h-full object-cover" />
                            : (user?.name?.[0]?.toUpperCase() ?? 'U')
                        }
                    </div>
                    <span className="hidden sm:block text-sm font-semibold text-gray-700 dark:text-gray-200 max-w-[100px] truncate">{user?.name}</span>
                    <Icon icon="solar:alt-arrow-down-bold" className="w-3.5 h-3.5 text-gray-400" />
                </button>

                {dropdownOpen && (
                    <>
                        <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-white/10 overflow-hidden z-50">
                            <Link to="/dashboard/profile" onClick={() => setDropdownOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors">
                                <Icon icon="solar:user-bold-duotone" className="w-4 h-4 text-violet-500" /> Profile Settings
                            </Link>
                            <Link to="/dashboard/wallet" onClick={() => setDropdownOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors">
                                <Icon icon="solar:wallet-bold-duotone" className="w-4 h-4 text-violet-500" /> My Wallet
                            </Link>
                            <div className="border-t border-gray-100 dark:border-white/10" />
                            <button onClick={handleLogout}
                                className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                <Icon icon="solar:logout-3-bold" className="w-4 h-4" /> Sign Out
                            </button>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}
