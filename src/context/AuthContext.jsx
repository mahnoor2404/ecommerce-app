import React, { createContext, useState, useEffect, useContext } from 'react';
import { 
  auth, 
  db 
} from '../firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile 
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up function
  async function signup(email, password, firstName, lastName, phone = '') {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update user profile
      await updateProfile(user, {
        displayName: `${firstName} ${lastName}`
      });

      // Create user document in Firestore
      const userRef = doc(db, "users", user.uid);
      await setDoc(userRef, {
        uid: user.uid,
        firstName: firstName,
        lastName: lastName,
        fullName: `${firstName} ${lastName}`,
        email: email,
        phone: phone,
        role: "customer", // Default role
        status: "active",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      // Fetch user data immediately after signup
      await fetchUserData(user.uid);

      return user;
    } catch (error) {
      console.error("Signup error:", error);
      throw error;
    }
  }

  // Login function - UPDATED to include role in currentUser
  async function login(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Fetch user data from Firestore
      const userData = await fetchUserData(user.uid);
      
      // Create enhanced user object with role
      const enhancedUser = {
        ...user,
        role: userData?.role || "customer" // Add role to user object
      };
      
      // Set current user with role
      setCurrentUser(enhancedUser);
      
      return enhancedUser;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  }

  // Logout function
  async function logout() {
    try {
      await signOut(auth);
      setCurrentUser(null);
      setUserData(null);
      localStorage.removeItem('user');
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  }

  // Fetch user data from Firestore - UPDATED to return data
  async function fetchUserData(uid) {
    try {
      if (!uid) return null;
      
      const userDoc = await getDoc(doc(db, "users", uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserData(data);
        
        // Update currentUser with role if it exists
        if (currentUser && data.role) {
          const updatedUser = {
            ...currentUser,
            role: data.role
          };
          setCurrentUser(updatedUser);
        }
        
        return data;
      } else {
        console.log("No user document found for UID:", uid);
        setUserData(null);
        return null;
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      return null;
    }
  }

  // Update user data
  async function updateUserData(uid, data) {
    try {
      const userRef = doc(db, "users", uid);
      await setDoc(userRef, {
        ...data,
        updatedAt: serverTimestamp()
      }, { merge: true });
      
      // Refresh user data
      await fetchUserData(uid);
      return true;
    } catch (error) {
      console.error("Error updating user data:", error);
      throw error;
    }
  }

  // Check if user is admin
  function isAdmin() {
    if (!currentUser) return false;
    
    // Check role from userData first, then from currentUser.role
    const role = userData?.role || currentUser?.role;
    return role === "admin";
  }

  // Get user role
  function getUserRole() {
    if (!currentUser) return "guest";
    
    // Check role from userData first, then from currentUser.role
    return userData?.role || currentUser?.role || "customer";
  }

  // Manual admin role check (for debugging)
  async function checkAdminRole() {
    if (!currentUser) return false;
    
    try {
      const userDoc = await getDoc(doc(db, "users", currentUser.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        console.log("Admin check - Firestore data:", data);
        console.log("Role:", data.role);
        return data.role === "admin";
      }
      return false;
    } catch (error) {
      console.error("Error checking admin role:", error);
      return false;
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log("Auth state changed, user:", user?.email);
      
      if (user) {
        // Create basic user object
        const basicUser = {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          emailVerified: user.emailVerified,
          metadata: user.metadata
        };
        
        setCurrentUser(basicUser);
        
        // Fetch user data from Firestore
        const userData = await fetchUserData(user.uid);
        
        // Create enhanced user with role
        const enhancedUser = {
          ...basicUser,
          role: userData?.role || "customer"
        };
        
        setCurrentUser(enhancedUser);
        console.log("Enhanced user with role:", enhancedUser.role);
        
        // Store in localStorage for persistence
        localStorage.setItem('user', JSON.stringify(enhancedUser));
      } else {
        setCurrentUser(null);
        setUserData(null);
        localStorage.removeItem('user');
      }
      
      setLoading(false);
    });

    // Check localStorage for cached user on initial load
    const cachedUser = localStorage.getItem('user');
    if (cachedUser) {
      try {
        const parsedUser = JSON.parse(cachedUser);
        setCurrentUser(parsedUser);
      } catch (error) {
        console.error("Error parsing cached user:", error);
        localStorage.removeItem('user');
      }
    }

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userData,
    signup,
    login,
    logout,
    updateUserData,
    isAdmin,
    getUserRole,
    checkAdminRole,
    fetchUserData,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}