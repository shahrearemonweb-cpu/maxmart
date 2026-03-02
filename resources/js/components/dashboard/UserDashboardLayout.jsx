import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { UserDashboardProvider, useUserDashboard } from '../../context/UserDashboardContext';
import { useAuth } from '../../context/AuthContext';
import UserSidebar from './UserSidebar';
import UserTopNav from './UserTopNav';

function DashboardShell() {
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
    const { loading } = useUserDashboard();
    const { user } = useAuth();

    // Redirect unauthenticated users to login
    if (!user) return <Navigate to="/login" replace />;

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-violet-500 border-t-transparent animate-spin" />
                    <p className="text-sm font-semibold text-gray-400">Loading your dashboard…</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
            <UserSidebar
                mobileOpen={mobileDrawerOpen}
                onClose={() => setMobileDrawerOpen(false)}
            />

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <UserTopNav onMenuToggle={() => setMobileDrawerOpen(o => !o)} />

                <main className="flex-1 overflow-y-auto p-4 lg:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default function UserDashboardLayout() {
    return (
        <UserDashboardProvider>
            <DashboardShell />
        </UserDashboardProvider>
    );
}
