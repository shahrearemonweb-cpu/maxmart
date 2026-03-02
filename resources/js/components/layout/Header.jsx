import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import MiniCart from '../MiniCart';
import { useAuth } from '../../context/AuthContext';
import { Icon } from '@iconify/react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showUserMenu, setShowUserMenu] = useState(false);

    const { cartCount, openCart } = useCart();
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu and user menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setShowUserMenu(false);
    }, [location.pathname]);

    useEffect(() => {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const savedDark = localStorage.getItem('nexmart-dark-mode');
        const shouldBeDark = savedDark === 'true' || (!savedDark && prefersDark);
        setIsDark(shouldBeDark);
        document.documentElement.classList.toggle('dark', shouldBeDark);
    }, []);

    const toggleDarkMode = () => {
        const next = !isDark;
        setIsDark(next);
        document.documentElement.classList.toggle('dark', next);
        localStorage.setItem('nexmart-dark-mode', next);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };

    const handleLogout = () => {
        logout();
        setShowUserMenu(false);
        navigate('/');
    };

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Shop', href: '/shop' },
        { name: 'Vendors', href: '/vendors' },
        { name: 'Flash Sales', href: '/flash-sales' },
    ];

    const isActive = (href) => {
        if (href === '/') return location.pathname === '/';
        return location.pathname.startsWith(href);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? 'bg-white/70 dark:bg-[var(--color-card-dark)]/70 backdrop-blur-xl border-b border-[var(--color-border)]/50 shadow-[0_8px_32px_rgba(0,0,0,0.04)]'
                : 'bg-transparent py-2'
                }`}
        >
            <div className="container">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-brand-light)] flex items-center justify-center text-white font-black text-xl shadow-lg shadow-[var(--color-brand)]/20 transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110">
                            N
                        </div>
                        <span className="text-lg font-black text-[var(--color-text-primary)] tracking-tight">
                            NexMart
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={`text-[13px] font-black uppercase tracking-widest transition-all duration-300 relative py-2 group/nav ${isActive(link.href)
                                    ? 'text-[var(--color-brand)]'
                                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
                                    }`}
                            >
                                {link.name}
                                <span className={`absolute bottom-0 left-0 h-0.5 bg-[var(--color-brand)] transition-all duration-500 ${isActive(link.href) ? 'w-full' : 'w-0 group-hover/nav:w-full'}`} />
                            </Link>
                        ))}
                    </nav>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className={`hidden md:flex flex-1 max-w-sm mx-6 transition-all ${isSearchFocused ? 'max-w-md' : ''}`}>
                        <div className="relative w-full">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search products, brands..."
                                className="input-premium pr-12 text-[13px] h-11 border-transparent bg-[var(--color-surface)]/50 focus:bg-white focus:border-[var(--color-brand)]/20"
                                onFocus={() => setIsSearchFocused(true)}
                                onBlur={() => setIsSearchFocused(false)}
                            />
                            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-brand)] transition-all">
                                <Icon icon="solar:magnifer-linear" className="w-5 h-5" />
                            </button>
                        </div>
                    </form>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                        {/* Dark Mode Toggle */}
                        <button
                            onClick={toggleDarkMode}
                            className="w-10 h-10 flex items-center justify-center rounded-xl text-[var(--color-text-muted)] hover:bg-[var(--color-brand)]/5 hover:text-[var(--color-brand)] transition-all duration-300"
                            aria-label="Toggle dark mode"
                        >
                            <Icon
                                icon={isDark ? "solar:sun-2-linear" : "solar:moon-linear"}
                                className="w-6 h-6"
                            />
                        </button>

                        {/* Cart */}
                        <button
                            onClick={openCart}
                            className="w-10 h-10 flex items-center justify-center rounded-xl text-[var(--color-text-muted)] hover:bg-[var(--color-brand)]/5 hover:text-[var(--color-brand)] transition-all duration-300 relative"
                            aria-label={`Cart (${cartCount} items)`}
                        >
                            <Icon icon="solar:bag-3-linear" className="w-6 h-6" />
                            {cartCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[var(--color-brand)] text-white text-[9px] font-black rounded-full flex items-center justify-center shadow-lg shadow-[var(--color-brand)]/40 animate-scale-in">
                                    {cartCount > 99 ? '99+' : cartCount}
                                </span>
                            )}
                        </button>

                        {/* User Menu */}
                        <div className="relative hidden md:block">
                            {isAuthenticated ? (
                                <>
                                    <button
                                        onClick={() => setShowUserMenu(!showUserMenu)}
                                        className="flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-[var(--color-surface)] hover:bg-[var(--color-brand)]/5 border border-transparent hover:border-[var(--color-brand)]/20 transition-all duration-300 group"
                                    >
                                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-brand-light)] flex items-center justify-center text-white font-black text-xs shadow-md">
                                            {user?.name?.[0]?.toUpperCase() || 'U'}
                                        </div>
                                        <Icon icon="solar:alt-arrow-down-linear" className={`w-4 h-4 text-[var(--color-text-muted)] transition-transform duration-300 ${showUserMenu ? 'rotate-180' : ''}`} />
                                    </button>
                                    {showUserMenu && (
                                        <div className="absolute right-0 top-full mt-2 w-48 card shadow-xl py-1 z-50">
                                            <div className="px-4 py-2 border-b border-[var(--color-border)]">
                                                <p className="text-sm font-semibold truncate">{user?.name}</p>
                                                <p className="text-xs text-[var(--color-text-muted)] truncate">{user?.email}</p>
                                            </div>
                                            <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-brand)]/5 transition-colors group">
                                                <Icon icon="solar:user-circle-linear" className="w-5 h-5 text-[var(--color-text-muted)] group-hover:text-[var(--color-brand)]" />
                                                Dashboard
                                            </Link>
                                            <Link to="/dashboard/orders" className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-brand)]/5 transition-colors group">
                                                <Icon icon="solar:box-linear" className="w-5 h-5 text-[var(--color-text-muted)] group-hover:text-[var(--color-brand)]" />
                                                My Orders
                                            </Link>
                                            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-bold text-[var(--color-danger)] hover:bg-[var(--color-danger)]/5 transition-colors group">
                                                <Icon icon="solar:logout-linear" className="w-5 h-5" />
                                                Sign Out
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <Link to="/login" className="text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors px-2 py-1">
                                        Sign In
                                    </Link>
                                    <Link to="/register" className="btn btn-primary text-sm py-1.5 px-4">
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] transition-colors"
                            aria-label="Toggle menu"
                        >
                            <Icon
                                icon={isMobileMenuOpen ? "solar:close-circle-linear" : "solar:hamburger-menu-linear"}
                                className="w-6 h-6"
                            />
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden py-4 border-t border-[var(--color-border)] animate-fade-in">
                        {/* Mobile Search */}
                        <form onSubmit={handleSearch} className="mb-4">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search products..."
                                    className="input w-full pr-10"
                                />
                                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </button>
                            </div>
                        </form>
                        <nav className="flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={`px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive(link.href)
                                        ? 'bg-[var(--color-brand)]/10 text-[var(--color-brand)]'
                                        : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface)]'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="border-t border-[var(--color-border)] mt-2 pt-2">
                                {isAuthenticated ? (
                                    <>
                                        <Link to="/dashboard" className="px-4 py-3 text-sm font-medium text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] rounded-lg flex items-center gap-2">
                                            👤 My Dashboard
                                        </Link>
                                        <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-sm font-medium text-[var(--color-danger)] hover:bg-[var(--color-surface)] rounded-lg">
                                            🚪 Sign Out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" className="px-4 py-3 text-sm font-medium text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] rounded-lg block">
                                            Sign In
                                        </Link>
                                        <Link to="/register" className="px-4 py-3 text-sm font-medium text-[var(--color-brand)] hover:bg-[var(--color-surface)] rounded-lg block">
                                            Create Account
                                        </Link>
                                    </>
                                )}
                            </div>
                        </nav>
                    </div>
                )}
            </div>
            <MiniCart />
        </header>
    );
};

export default Header;
