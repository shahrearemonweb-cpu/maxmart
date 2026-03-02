import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import axios from 'axios';

const UserDashboardContext = createContext();

export function UserDashboardProvider({ children }) {
    const [user, setUser] = useState(null);
    const [wallet, setWallet] = useState(null);
    const [loyalty, setLoyalty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem('dashboardDark');
        return saved ? JSON.parse(saved) : false;
    });

    // Apply dark mode class on <html>
    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
        localStorage.setItem('dashboardDark', JSON.stringify(darkMode));
    }, [darkMode]);

    const toggleDark = () => setDarkMode(d => !d);

    // Fetch profile + wallet from API
    const fetchProfile = useCallback(async () => {
        try {
            const { data } = await axios.get('/api/v1/user/profile');
            setUser(data);
        } catch {
            setUser(null);
        }
    }, []);

    const fetchWallet = useCallback(async () => {
        try {
            const [walletRes, loyaltyRes] = await Promise.all([
                axios.get('/api/v1/user/wallet'),
                axios.get('/api/v1/user/loyalty'),
            ]);
            setWallet(walletRes.data);
            setLoyalty(loyaltyRes.data);
        } catch {
            /* silently fail */
        }
    }, []);

    useEffect(() => {
        const init = async () => {
            await fetchProfile();
            await fetchWallet();
            setLoading(false);
        };
        init();
    }, []);

    const refreshProfile = async () => {
        const { data } = await axios.get('/api/v1/user/profile');
        setUser(data);
        return data;
    };

    return (
        <UserDashboardContext.Provider value={{
            user, setUser, wallet, loyalty,
            loading, darkMode, toggleDark,
            refreshProfile, fetchWallet,
        }}>
            {children}
        </UserDashboardContext.Provider>
    );
}

export const useUserDashboard = () => useContext(UserDashboardContext);
