import { createContext, useContext } from 'react';
import { useAuth } from './AuthContext';

const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
    const { user, login, logout, isLoading, isAuthenticated, isAdmin } = useAuth();

    // Map AuthContext values to legacy AdminAuth names
    const value = {
        admin: user,
        token: localStorage.getItem('nexmart-token'),
        loading: isLoading,
        login: (email, password) => login(email, password, 'admin'),
        logout,
        isAuthenticated: isAuthenticated && isAdmin,
        isSuperAdmin: user?.role === 'super_admin'
    };

    return (
        <AdminAuthContext.Provider value={value}>
            {children}
        </AdminAuthContext.Provider>
    );
};

export const useAdminAuth = () => {
    const context = useContext(AdminAuthContext);
    if (!context) {
        throw new Error('useAdminAuth must be used within an AdminAuthProvider');
    }
    return context;
};

export default AdminAuthContext;

