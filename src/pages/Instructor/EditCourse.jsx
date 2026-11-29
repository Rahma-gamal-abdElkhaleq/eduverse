import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { AuthContext } from "../../Context/AuthContext";
import { CoursesContext } from "../../Context/CoursesContext/CoursesContext";
import CourseForm from "../../components/CourseForm/CourseForm";

function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, role } = useContext(AuthContext);
  const { courses } = useContext(CoursesContext);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const course = courses.find((item) => item.id === id);

  if (!course) {
    return <p>Course not found.</p>;
  }

  // صاحب الكورس أو الـ Admin بس
  const canEdit =
    currentUser && (course.instructorId === currentUser.uid || role === "admin");

  if (!canEdit) {
    return <p>You can only edit your own courses.</p>;
  }

  async function handleUpdate(data) {
    setSaving(true);
    setError("");

    try {
      // updateDoc بتغيّر الحقول اللي بنبعتها بس، وبتسيب الباقي زي ما هو
      // (زي instructorId و rating)
      await updateDoc(doc(db, "courses", id), {
        ...data,
        updatedAt: new Date().toISOString(),
      });

     navigate(role === "admin" ? "/admin/courses" : "/instructor");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <CourseForm
      initialData={course}
      onSubmit={handleUpdate}
      submitLabel="Save Changes"
      saving={saving}
      error={error}
    />
  );
}

export default EditCourse;