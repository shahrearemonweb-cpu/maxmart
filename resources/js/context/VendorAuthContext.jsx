import { createContext, useContext } from 'react';
import { useAuth } from './AuthContext';

const VendorAuthContext = createContext(null);

export const useVendorAuth = () => {
    const context = useContext(VendorAuthContext);
    if (!context) {
        throw new Error('useVendorAuth must be used within a VendorAuthProvider');
    }
    return context;
};

export const VendorAuthProvider = ({ children }) => {
    const { user, login, register, logout, isLoading, isVendor } = useAuth();

    // Map AuthContext values to legacy VendorAuth names
    const value = {
        vendor: user?.vendor || user,
        token: localStorage.getItem('nexmart-token'),
        loading: isLoading,
        login: (email, password) => login(email, password, 'vendor'),
        register: (data) => register(data, 'vendor'),
        logout,
        isAuthenticated: !!user && isVendor,
        setVendor: () => { } // Legacy placeholder
    };

    return (
        <VendorAuthContext.Provider value={value}>
            {children}
        </VendorAuthContext.Provider>
    );
};

export default VendorAuthContext;

