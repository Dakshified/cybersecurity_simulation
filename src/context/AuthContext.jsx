import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [stats, setStats] = useState({
        urgency: 0,
        fear: 0,
        greed: 0,
        authority: 0,
        totalAttempts: 0
    });

    // Login: Check credentials against localStorage
    const login = (username, password) => {
        const storedUsers = JSON.parse(localStorage.getItem('cyber_users') || '[]');
        const foundUser = storedUsers.find(u => u.username === username && u.password === password);

        if (foundUser) {
            setUser(foundUser);
            // Persist current session
            localStorage.setItem('cyber_current_session', JSON.stringify(foundUser));
            return { success: true };
        } else {
            // Check if user exists but wrong password
            const userExists = storedUsers.find(u => u.username === username);
            if (userExists) {
                return { success: false, message: "Access Denied: Invalid Credentials." };
            } else {
                return { success: false, message: "Identity Not Found. Please Register." };
            }
        }
    };

    // Register: Save new user to localStorage
    const register = (userData) => {
        const storedUsers = JSON.parse(localStorage.getItem('cyber_users') || '[]');

        if (storedUsers.find(u => u.username === userData.username)) {
            return { success: false, message: "Agent Identity Already Exists." };
        }

        const newUser = {
            ...userData,
            avatar: '🕵️‍♂️'
        };

        const updatedUsers = [...storedUsers, newUser];
        localStorage.setItem('cyber_users', JSON.stringify(updatedUsers));

        // Auto-login after register
        setUser(newUser);
        localStorage.setItem('cyber_current_session', JSON.stringify(newUser));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('cyber_current_session');
        setStats({ urgency: 0, fear: 0, greed: 0, authority: 0, totalAttempts: 0 });
    };

    const recordFailure = (psychTrait) => {
        if (!psychTrait) return;
        setStats(prev => ({
            ...prev,
            [psychTrait]: prev[psychTrait] + 1,
            totalAttempts: prev.totalAttempts + 1
        }));
    };

    const recordSuccess = () => {
        setStats(prev => ({
            ...prev,
            totalAttempts: prev.totalAttempts + 1
        }));
    };

    // Restore session
    useEffect(() => {
        const savedSession = localStorage.getItem('cyber_current_session');
        if (savedSession) {
            setUser(JSON.parse(savedSession));
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, register, logout, stats, recordFailure, recordSuccess }}>
            {children}
        </AuthContext.Provider>
    );
};
