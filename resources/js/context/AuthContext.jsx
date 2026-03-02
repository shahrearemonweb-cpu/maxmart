import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('nexmart-user')) || null;
        } catch {
            return null;
        }
    });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Initial Auth Check
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('nexmart-token');
            if (token && !user) {
                try {
                    // Try to fetch profile from any of the endpoints depending on role or a unified one
                    // For now, let's try a generic check or base it on stored user role
                    const storedUser = JSON.parse(localStorage.getItem('nexmart-user'));
                    let endpoint = '/api/v1/user/profile';
                    if (storedUser?.role === 'admin' || storedUser?.role === 'super_admin') endpoint = '/api/v1/admin/profile';
                    if (storedUser?.role === 'vendor') endpoint = '/api/v1/vendor/profile';

                    const { data } = await api.get(endpoint);
                    const userData = data.user || data;
                    setUser(userData);
                    localStorage.setItem('nexmart-user', JSON.stringify(userData));
                } catch (err) {
                    console.error('Initial auth check failed', err);
                    logout();
                }
            }
            setIsLoading(false);
        };
        checkAuth();
    }, [user]);

    const login = useCallback(async (email, password, type = 'user') => {
        setIsLoading(true);
        setError(null);
        try {
            let endpoint = '/api/v1/user/login';
            if (type === 'admin') endpoint = '/api/v1/admin/login';
            if (type === 'vendor') endpoint = '/api/v1/vendor/login';

            const { data } = await api.post(endpoint, { email, password });

            const userData = data.user;
            const token = data.token;

            localStorage.setItem('nexmart-token', token);
            localStorage.setItem('nexmart-user', JSON.stringify(userData));

            setUser(userData);
            toast.success('Login successful');
            return { success: true, user: userData };
        } catch (err) {
            const msg = err.response?.data?.message || 'Login failed';
            setError(msg);
            toast.error(msg);
            return { success: false, error: msg };
        } finally {
            setIsLoading(false);
        }
    }, []);

    const register = useCallback(async (formData, type = 'user') => {
        setIsLoading(true);
        setError(null);
        try {
            let endpoint = '/api/v1/user/register';
            if (type === 'vendor') endpoint = '/api/v1/vendor/register';

            const { data } = await api.post(endpoint, formData);

            const userData = data.user;
            const token = data.token;

            localStorage.setItem('nexmart-token', token);
            localStorage.setItem('nexmart-user', JSON.stringify(userData));

            setUser(userData);
            toast.success('Registration successful');
            return { success: true, user: userData };
        } catch (err) {
            const msg = err.response?.data?.message || 'Registration failed';
            setError(msg);
            toast.error(msg);
            return { success: false, error: msg };
        } finally {
            setIsLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('nexmart-token');
        localStorage.removeItem('nexmart-user');
        setUser(null);
        // Navigate to login if not already there
        if (!window.location.pathname.includes('/login')) {
            window.location.href = '/login';
        }
    }, []);

    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated,
            isLoading,
            error,
            login,
            register,
            logout,
            isAdmin: user?.role === 'admin' || user?.role === 'super_admin',
            isVendor: user?.role === 'vendor',
            isUser: user?.role === 'user' || user?.role === 'customer'
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};

export default AuthContext;

