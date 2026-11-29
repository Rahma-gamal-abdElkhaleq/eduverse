import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { AuthContext } from "../../Context/AuthContext";
import { CoursesContext } from "../../Context/CoursesContext/CoursesContext";
import { EnrollmentContext } from "../../Context/EnrollmentContext";
import "./Admin.css";

function ManageCourses() {
  const { currentUser, role } = useContext(AuthContext);
  const { courses } = useContext(CoursesContext);
  const { enrollments } = useContext(EnrollmentContext);

  if (!currentUser || role !== "admin") {
    return <p>This page is for admins only.</p>;
  }

  async function handleDelete(courseId, title) {
    const confirmed = window.confirm(`Delete "${title}"? This cannot be undone.`);
    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "courses", courseId));
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="admin-page">
      <h1>Manage Courses</h1>

      <div className="admin-list">
        {courses.map((course) => {
          const enrolledCount = enrollments.filter(
            (e) => e.courseId === course.id
          ).length;

          return (
            <div className="admin-row" key={course.id}>
              <img
                src={course.thumbnail}
                alt={course.title}
                onError={(e) => (e.target.style.visibility = "hidden")}
              />
              <div className="admin-row-info">
                <h3>{course.title}</h3>
                <p>By {course.instructorName} · {course.category}</p>
              </div>
              <span className="admin-badge"><i class="fa-solid fa-users"></i> {enrolledCount}</span>
              <div className="admin-actions">
                <Link to={`/instructor/courses/${course.id}/edit`}>
                  <button className="admin-edit-btn">Edit</button>
                </Link>
                <button
                  className="admin-delete-btn"
                  onClick={() => handleDelete(course.id, course.title)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ManageCourses;