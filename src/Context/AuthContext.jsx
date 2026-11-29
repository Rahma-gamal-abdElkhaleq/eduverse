import { createContext, useState, useEffect } from "react";
import { auth, db } from "../firebase/config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null); // بيانات Firebase Auth (uid, email)
  const [userData, setUserData] = useState(null); // بيانات Firestore (name, role)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeProfile = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);

      // نوقف مراقبة الـ profile القديم (لو كان فيه مستخدم قبل كده)
      if (unsubscribeProfile) {
        unsubscribeProfile();
        unsubscribeProfile = null;
      }

      if (user) {
        // نراقب document المستخدم في Firestore
        // استخدمنا onSnapshot مش getDoc عشان لو الـ document اتكتب بعد التسجيل بلحظة، نلقطه
        unsubscribeProfile = onSnapshot(
          doc(db, "users", user.uid),
          (snap) => {
            setUserData(snap.exists() ? snap.data() : null);
            setLoading(false);
          },
          (error) => {
            console.error("Firestore error:", error);
            setLoading(false);
          }
        );
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
    };
  }, []);

  function logout() {
    return signOut(auth);
  }

  const role = userData?.role;

  return (
    <AuthContext.Provider value={{ currentUser, userData, role, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}