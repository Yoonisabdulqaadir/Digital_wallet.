import { createContext, useContext, useState, useEffect } from 'react';
import { mockApi } from '../services/mockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for existing session on load
    useEffect(() => {
        const checkSession = async () => {
            try {
                const storedUser = localStorage.getItem('paywallet_current_user');
                if (storedUser) {
                    setUser(JSON.parse(storedUser));
                }
            } catch (error) {
                console.error('Session restore failed:', error);
            } finally {
                setLoading(false);
            }
        };
        checkSession();
    }, []);

    const login = async (email, password) => {
        try {
            const userData = await mockApi.login(email, password);
            setUser(userData);
            return userData;
        } catch (error) {
            throw error;
        }
    };

    const register = async (name, email, password) => {
        try {
            const userData = await mockApi.register({ name, email, password });
            setUser(userData);
            return userData;
        } catch (error) {
            throw error;
        }
    };

    const loginWithGoogle = async (googleProfile) => {
        try {
            const userData = await mockApi.loginWithGoogle(googleProfile);
            setUser(userData);
            return userData;
        } catch (error) {
            throw error;
        }
    };

    const logout = async () => {
        try {
            await mockApi.logout();
        } finally {
            setUser(null);
        }
    };

    const updateUserBalance = (newBalance) => {
        if (user) {
            const updatedUser = { ...user, balance: newBalance };
            setUser(updatedUser);
            localStorage.setItem('paywallet_current_user', JSON.stringify(updatedUser));
        }
    };

    const updateProfile = async (updates) => {
        try {
            if (user) {
                const updatedUser = await mockApi.updateProfile(user.id, updates);
                setUser(updatedUser);
                return updatedUser;
            }
        } catch (error) {
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, loginWithGoogle, logout, loading, updateUserBalance, updateProfile }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
