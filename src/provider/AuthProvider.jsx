import React, { createContext, useEffect, useState } from 'react';
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup
} from 'firebase/auth'; // Import necessary Firebase Auth functions
import app from '../firebase/firebase.config'; // Your Firebase app configuration

// Create Firebase Auth instance
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider(); // For Google Sign-In

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Initialize user as null
    const [loading, setLoading] = useState(true); // Initial loading state

    // --- Firebase User Management Functions ---
    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const signIn = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    const signInWithGoogle = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    };

    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    };

    const updateUserProfile = (name, photo) => {
        return updateProfile(auth.currentUser, {
            displayName: name,
            photoURL: photo
        });
    };

    // --- Core Firebase Auth State Listener with Token Handling ---
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                // User is signed in. Get the ID token.
                try {
                    // forceRefresh: true is usually NOT needed here.
                    // Firebase SDK manages token refresh automatically.
                    // Calling getIdToken() without forceRefresh will return the current valid token,
                    // or refresh it if expired, and then return the new one.
                    const idToken = await currentUser.getIdToken();
                    // console.log("Firebase ID Token in AuthProvider:", idToken); // Debugging

                    // Attach the ID token to the user object in context
                    setUser({ ...currentUser, accessToken: idToken });

                    // Optional: If you're using your custom JWTs (as discussed in server-side)
                    // This is where you would send the Firebase ID Token to your server's /jwt endpoint
                    // and store the custom JWT received back.
                    // Example:
                    /*
                    fetch(`${import.meta.env.VITE_SERVER_URL}/jwt`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${idToken}` // Send Firebase ID token
                        }
                    })
                    .then(res => res.json())
                    .then(data => {
                        if (data.success && data.token) {
                            localStorage.setItem('yourCustomJwtToken', data.token); // Store your custom JWT
                            // You might also want to set it in a global Axios header directly here
                            // axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
                        }
                    })
                    .catch(error => console.error("Error getting custom JWT:", error));
                    */

                } catch (error) {
                    console.error("Error getting Firebase ID token:", error);
                    setUser(currentUser); // Still set the user, but without the token if there's an error
                }
            } else {
                // User is signed out
                setUser(null);
                // Optional: Clear any stored custom JWT or tokens when user logs out
                // localStorage.removeItem('yourCustomJwtToken');
                // delete axiosInstance.defaults.headers.common['Authorization'];
            }
            setLoading(false); // Set loading to false once auth state is determined
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
    }, []); // Empty dependency array means this runs once on mount

    const authInfo = {
        user,
        loading,
        createUser,
        signIn,
        signInWithGoogle,
        logOut,
        updateUserProfile,
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;