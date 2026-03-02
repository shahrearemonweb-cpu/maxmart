import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Icon } from '@iconify/react';

const AdminAuthGuard = () => {
    const { isAuthenticated, isLoading, isAdmin } = useAuth();

    const location = useLocation();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center">
                <Icon icon="solar:shield-keyhole-bold-duotone" className="w-16 h-16 text-white/20 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60 mt-6">Verifying Credentials</p>
            </div>
        );
    }

    if (!isAuthenticated || !isAdmin) {
        return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }


    return <Outlet />;
};

export default AdminAuthGuard;
