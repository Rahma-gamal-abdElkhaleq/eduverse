import { createContext, useState, useEffect, useContext } from "react";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/config";
import { AuthContext } from "./AuthContext";

export const EnrollmentContext = createContext();

export function EnrollmentProvider({ children }) {
  const { currentUser } = useContext(AuthContext);
  const [enrollments, setEnrollments] = useState([]);

  const uid = currentUser?.uid;

  useEffect(() => {
    // الزائر (مش مسجل دخول) مالوش صلاحية يقرا الـ enrollments
    if (!uid) {
      setEnrollments([]);
      return;
    }

    const unsubscribe = onSnapshot(
      collection(db, "enrollments"),
      (snapshot) => {
        const list = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setEnrollments(list);
      },
      (error) => {
        console.error("Firestore error:", error);
      }
    );

    return () => unsubscribe();
  }, [uid]); // بيتنفذ تاني لما المستخدم يسجل دخول أو يعمل logout

  async function enrollInCourse(userId, course) {
    const alreadyEnrolled = enrollments.some(
      (item) => item.userId === userId && item.courseId === course.id
    );

    if (alreadyEnrolled) {
      return;
    }

    await addDoc(collection(db, "enrollments"), {
      userId: userId,
      courseId: course.id,
      courseName: course.title,
      enrolledAt: new Date().toISOString(),
      progress: 0,
      status: "active",
    });
  }

  function isEnrolled(userId, courseId) {
    return enrollments.some(
      (item) => item.userId === userId && item.courseId === courseId
    );
  }

  return (
    <EnrollmentContext.Provider
      value={{ enrollments, enrollInCourse, isEnrolled }}
    >
      {children}
    </EnrollmentContext.Provider>
  );
}