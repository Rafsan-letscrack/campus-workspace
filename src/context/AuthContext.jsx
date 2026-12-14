import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { isInstitutionalEmail, normalizeEmail } from "@/lib/validators";
import { getAuthErrorMessage } from "@/lib/authErrors";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const isAuthorizedCampusUser = Boolean(
    user && user.emailVerified && isInstitutionalEmail(user.email)
  );

  async function registerWithEmail(email, password) {
    const cleanEmail = normalizeEmail(email);
    if (!isInstitutionalEmail(cleanEmail)) {
      throw new Error(
        "Only institutional email addresses ending in .ac.bd (e.g., student@iiuc.ac.bd) are allowed."
      );
    }

    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );
      await sendEmailVerification(credential.user);
      setUser(credential.user);
      return credential.user;
    } catch (err) {
      throw new Error(getAuthErrorMessage(err));
    }
  }

  async function loginWithEmail(email, password) {
    const cleanEmail = normalizeEmail(email);
    if (!isInstitutionalEmail(cleanEmail)) {
      throw new Error(
        "Only institutional email addresses ending in .ac.bd (e.g., student@iiuc.ac.bd) can sign in."
      );
    }

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );
      await reload(credential.user);
      const refreshedUser = auth.currentUser;
      setUser(refreshedUser);

      if (!refreshedUser?.emailVerified) {
        return {
          user: refreshedUser,
          requiresVerification: true,
        };
      }

      return {
        user: refreshedUser,
        requiresVerification: false,
      };
    } catch (err) {
      throw new Error(getAuthErrorMessage(err));
    }
  }

  async function loginWithGoogle() {
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const signedInUser = credential.user;
      const email = normalizeEmail(signedInUser?.email);

      if (!isInstitutionalEmail(email)) {
        await signOut(auth);
        setUser(null);
        throw new Error(
          "Access denied: Google sign-in requires an institutional .ac.bd email address."
        );
      }

      if (!signedInUser.emailVerified) {
        await sendEmailVerification(signedInUser);
        setUser(signedInUser);
        return {
          user: signedInUser,
          requiresVerification: true,
        };
      }

      setUser(signedInUser);
      return {
        user: signedInUser,
        requiresVerification: false,
      };
    } catch (err) {
      throw new Error(getAuthErrorMessage(err));
    }
  }

  async function resendVerificationEmail() {
    if (!auth.currentUser) {
      throw new Error("No active session found. Please sign in again.");
    }
    try {
      await sendEmailVerification(auth.currentUser);
    } catch (err) {
      throw new Error(getAuthErrorMessage(err));
    }
  }

  async function refreshVerificationStatus() {
    if (!auth.currentUser) return false;
    await reload(auth.currentUser);
    const updatedUser = auth.currentUser;
    setUser(updatedUser);
    return Boolean(
      updatedUser &&
        updatedUser.emailVerified &&
        isInstitutionalEmail(updatedUser.email)
    );
  }

  async function logout() {
    await signOut(auth);
    setUser(null);
  }

  const value = {
    user,
    loading,
    isAuthorizedCampusUser,
    registerWithEmail,
    loginWithEmail,
    loginWithGoogle,
    resendVerificationEmail,
    refreshVerificationStatus,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
