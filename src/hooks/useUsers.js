import { useState, useEffect } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/config";

// Custom Hook: دالة عادية اسمها لازم يبدأ بـ use، وجواها نستخدم Hooks تانية
// أي صفحة محتاجة المستخدمين تكتب: const users = useUsers()
export function useUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "users"),
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          uid: d.id, // اسم الـ document هو الـ uid
          ...d.data(),
        }));
        setUsers(list);
      },
      (error) => {
        console.error("Firestore error:", error);
      }
    );

    return () => unsubscribe();
  }, []);

  return users;
}