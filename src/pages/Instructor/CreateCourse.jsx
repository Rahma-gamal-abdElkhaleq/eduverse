import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { AuthContext } from "../../Context/AuthContext";
import CourseForm from "../../components/CourseForm/CourseForm";

function CreateCourse() {
  const { currentUser, userData, role } = useContext(AuthContext);
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!currentUser || role !== "instructor") {
    return <p>This page is for instructors only.</p>;
  }

  async function handleCreate(data) {
    setSaving(true);
    setError("");

    try {
      await addDoc(collection(db, "courses"), {
        ...data, // كل بيانات الفورم (title, sections...)
        instructorId: currentUser.uid,
        instructorName: userData.name,
        rating: 0,
        studentsCount: 0,
        createdAt: new Date().toISOString(),
      });

      navigate("/instructor");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <CourseForm
      onSubmit={handleCreate}
      submitLabel="Publish Course"
      saving={saving}
      error={error}
    />
  );
}

export default CreateCourse;