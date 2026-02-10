import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthChange, signIn, signUp, logOut, getCurrentUserData } from '../firebase';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Listen for auth state changes
    useEffect(() => {
        const unsubscribe = onAuthChange(async (firebaseUser) => {
            if (firebaseUser) {
                // Get user data from Firestore with offline handling
                try {
                    const result = await getCurrentUserData(firebaseUser.uid);
                    if (result.success) {
                        setUser({
                            uid: firebaseUser.uid,
                            email: firebaseUser.email,
                            ...result.data
                        });
                    } else if (result.isOffline) {
                        // Offline - use basic auth data, will update when online
                        console.log('Offline mode: using basic user data');
                        setUser({
                            uid: firebaseUser.uid,
                            email: firebaseUser.email,
                            name: firebaseUser.displayName || 'User',
                            role: 'pending' // Role will be fetched when online
                        });
                    } else {
                        // User exists in Auth but not in Firestore
                        setUser({
                            uid: firebaseUser.uid,
                            email: firebaseUser.email,
                            name: firebaseUser.displayName || 'User'
                        });
                    }
                } catch (err) {
                    // Fallback for any unexpected errors
                    console.warn('Auth state error:', err.message);
                    setUser({
                        uid: firebaseUser.uid,
                        email: firebaseUser.email,
                        name: firebaseUser.displayName || 'User'
                    });
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Login with Firebase
    const login = async (email, password) => {
        setError(null);
        setLoading(true);
        try {
            const result = await signIn(email, password);
            if (!result.success) {
                setError(result.error);
                setLoading(false);
                return { success: false, error: result.error };
            }
            // User state will be updated by the onAuthChange listener
            return { success: true };
        } catch (err) {
            setError(err.message);
            setLoading(false);
            return { success: false, error: err.message };
        }
    };

    // Register new user with role
    const register = async (email, password, userData) => {
        setError(null);
        setLoading(true);
        try {
            const result = await signUp(email, password, userData);
            setLoading(false);
            if (!result.success) {
                setError(result.error);
                return { success: false, error: result.error };
            }
            return { success: true };
        } catch (err) {
            setError(err.message);
            setLoading(false);
            return { success: false, error: err.message };
        }
    };

    // Logout
    const logout = async () => {
        try {
            await logOut();
            setUser(null);
        } catch (err) {
            setError(err.message);
        }
    };

    // Clear error
    const clearError = () => setError(null);

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            error,
            login,
            register,
            logout,
            clearError
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
