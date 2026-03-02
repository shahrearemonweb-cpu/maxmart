import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Icon } from '@iconify/react';

const VendorAuthGuard = () => {
    const { isAuthenticated, isLoading, isVendor } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:shop-bold-duotone" className="w-16 h-16 text-emerald-500/20 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/40 mt-6">Verifying Vendor Status</p>
            </div>
        );
    }

    if (!isAuthenticated || !isVendor) {
        return <Navigate to="/vendor/login" state={{ from: location }} replace />;
    }

    return <Outlet />;
};

export default VendorAuthGuard;
