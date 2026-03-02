import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import VendorSidebar from './VendorSidebar';
import VendorHeader from './VendorHeader';
import { useVendorAuth } from '../../../context/VendorAuthContext';
import { VendorDashboardProvider } from '../../../context/VendorDashboardContext';

export default function VendorLayout() {
    const { vendor, token, loading } = useVendorAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-2xl border-4 border-emerald-500 border-t-transparent animate-spin mb-4" />
                <p className="text-sm font-black text-gray-400 uppercase tracking-widest animate-pulse">Synchronizing Elite Access...</p>
            </div>
        );
    }

    if (!token || !vendor) {
        return <Navigate to="/vendor/login" replace />;
    }

    return (
        <VendorDashboardProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500 flex relative overflow-hidden">
                {/* Background Blobs */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-emerald-500/5 dark:bg-emerald-500/10 blur-[120px] rounded-full animate-pulse-gentle"></div>
                    <div className="absolute bottom-[10%] left-[10%] w-[400px] h-[400px] bg-sky-500/5 dark:bg-sky-500/10 blur-[100px] rounded-full animate-pulse-gentle" style={{ animationDelay: '2s' }}></div>
                </div>

                {/* Desktop Sidebar */}
                <div className="hidden lg:block sticky top-0 h-screen shrink-0 z-30">
                    <VendorSidebar />
                </div>

                {/* Mobile Sidebar Overlay */}
                {mobileMenuOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden flex">
                        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
                        <div className="relative w-72 h-full bg-white dark:bg-gray-900 shadow-2xl animate-slide-in-left">
                            <VendorSidebar onNavigate={() => setMobileMenuOpen(false)} isMobile />
                        </div>
                    </div>
                )}

                {/* Main Content Area */}
                <div className="flex-1 w-full min-w-0 flex flex-col h-screen overflow-hidden relative z-10">
                    <VendorHeader onMenuClick={() => setMobileMenuOpen(true)} />
                    <main className="flex-1 overflow-y-auto scroll-smooth custom-scrollbar">
                        <div className="p-4 sm:p-6 lg:p-10 max-w-[1600px] mx-auto min-h-full">
                            <Outlet />
                        </div>
                    </main>
                </div>
            </div>
        </VendorDashboardProvider>
    );
}

