// Firebase Authentication Service for SmartGov Plus
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, secondaryAuth, db } from './config';

// Sign up new user with role
export const signUp = async (email, password, userData) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update display name
        await updateProfile(user, { displayName: userData.name });

        // Store user data in Firestore
        await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            email: email,
            name: userData.name,
            role: userData.role,
            ...userData,
            createdAt: new Date().toISOString()
        });

        return { success: true, user };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Sign in existing user - FAST version
export const signIn = async (email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Get user data from Firestore - use default cache for speed
        let userData = null;
        try {
            const userDoc = await getDoc(doc(db, 'users', user.uid));
            userData = userDoc.exists() ? userDoc.data() : null;
        } catch (firestoreError) {
            console.warn('Could not fetch user data:', firestoreError.message);
            userData = {
                uid: user.uid,
                email: user.email,
                name: user.displayName || 'User',
                role: 'unknown'
            };
        }

        return { success: true, user, userData };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Sign out user
export const logOut = async () => {
    try {
        await signOut(auth);
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Get current user data from Firestore
export const getCurrentUserData = async (uid) => {
    try {
        const userDoc = await getDoc(doc(db, 'users', uid));
        if (userDoc.exists()) {
            return { success: true, data: userDoc.data() };
        }
        return { success: false, error: 'User not found' };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Auth state observer
export const onAuthChange = (callback) => {
    return onAuthStateChanged(auth, callback);
};

// Create teacher account using SECONDARY auth (doesn't log out admin!)
export const createTeacherAccount = async (email, password, teacherData) => {
    try {
        // Use secondary auth to create user - this won't affect main session
        const userCredential = await createUserWithEmailAndPassword(secondaryAuth, email, password);
        const user = userCredential.user;

        await updateProfile(user, { displayName: teacherData.name });

        // Store teacher data in users collection
        await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            teacherId: teacherData.teacherId || '',
            email: email,
            name: teacherData.name,
            role: 'teacher',
            assignedClass: teacherData.assignedClass || '',
            subject: teacherData.subject || '',
            schoolId: teacherData.schoolId || '',
            createdAt: new Date().toISOString()
        });

        // Sign out from secondary auth (cleanup)
        await signOut(secondaryAuth);

        return { success: true, teacherId: user.uid };
    } catch (error) {
        return { success: false, error: error.message };
    }
};
