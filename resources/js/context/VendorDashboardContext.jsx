import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useVendorAuth } from './VendorAuthContext';

const VendorDashboardContext = createContext();

export function VendorDashboardProvider({ children }) {
    const { vendor, token } = useVendorAuth();
    const [vendorData, setVendorData] = useState(vendor);
    const [loading, setLoading] = useState(false);
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem('vendorDark');
        return saved ? JSON.parse(saved) : false;
    });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
        localStorage.setItem('vendorDark', JSON.stringify(darkMode));
    }, [darkMode]);

    useEffect(() => {
        if (vendor) setVendorData(vendor);
    }, [vendor]);

    const refreshVendor = useCallback(async () => {
        if (!token) return;
        setLoading(true);
        try {
            const { data } = await axios.get('/api/v1/vendor/profile');
            setVendorData(data);
        } catch (err) {
            console.error("Failed to refresh vendor data", err);
        } finally {
            setLoading(false);
        }
    }, [token]);

    const toggleDark = () => setDarkMode(!darkMode);

    return (
        <VendorDashboardContext.Provider value={{
            vendor: vendorData,
            loading,
            darkMode,
            toggleDark,
            refreshVendor
        }}>
            {children}
        </VendorDashboardContext.Provider>
    );
}

export const useVendorDashboard = () => useContext(VendorDashboardContext);
