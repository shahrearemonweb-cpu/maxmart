import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Icon } from '@iconify/react';

const UserAuthGuard = () => {
    const { isAuthenticated, isLoading, isUser } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center">
                <Icon icon="solar:user-bold-duotone" className="w-16 h-16 text-black/10 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-black w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-black/40 mt-6">Syncing Account</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Role check: Only allow 'user' or 'customer' to access this area (or admins/vendors as well if desired)
    // Here we enforce basic auth for now, but can refine if needed.
    return <Outlet />;
};

export default UserAuthGuard;
