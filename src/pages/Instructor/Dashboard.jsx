// import React, { useContext } from "react";
// import { Link } from "react-router-dom";
// import { AuthContext } from "../../Context/AuthContext";
// import { CoursesContext } from "../../Context/CoursesContext/CoursesContext";
// import { EnrollmentContext } from "../../Context/EnrollmentContext";
// import "./Dashboard.css";

// function Dashboard() {
//   const { currentUser, userData, role } = useContext(AuthContext);
//   const { courses } = useContext(CoursesContext);
//   const { enrollments } = useContext(EnrollmentContext);

//   if (!currentUser || role !== "instructor") {
//     return <p>This page is for instructors only.</p>;
//   }

//   // كورسات الـ Instructor الحالي بس
//   const myCourses = courses.filter(
//     (course) => course.instructorId === currentUser.uid
//   );

//   // نضيف لكل كورس عدد الطلبة المسجلين فيه (من enrollments الحقيقية)
//   const coursesWithCount = myCourses.map((course) => ({
//     ...course,
//     enrolledCount: enrollments.filter((e) => e.courseId === course.id).length,
//   }));

//   // إجمالي الطلبة في كل كورساته
//   const totalStudents = enrollments.filter((e) =>
//     myCourses.some((course) => course.id === e.courseId)
//   ).length;

//   return (
//     <div className="dashboard">
//       <h1>Welcome, {userData?.name}</h1>

//       <div className="dashboard-stats">
//         <div className="stat-box">
//           <h2>{myCourses.length}</h2>
//           <p>My Courses</p>
//         </div>
//         <div className="stat-box">
//           <h2>{totalStudents}</h2>
//           <p>Total Enrollments</p>
//         </div>
//       </div>

//       <div className="dashboard-header">
//         <h2>My Courses</h2>
//         <Link to="/instructor/courses/create">
//           <button className="add-course-btn">+ Add New Course</button>
//         </Link>
//       </div>

//       {coursesWithCount.length === 0 ? (
//         <p className="empty-msg">You haven't created any courses yet.</p>
//       ) : (
//         <div className="dashboard-list">
//           {coursesWithCount.map((course) => (
//             <div className="dashboard-row" key={course.id}>
//               <img src={course.thumbnail} alt={course.title} />
//               <div className="dashboard-row-info">
//                 <h3>{course.title}</h3>
//                 <p>{course.category} · {course.level}</p>
//               </div>
//               <span className="dashboard-count">
//                 👥 {course.enrolledCount} enrolled
//               </span>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Dashboard;
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { AuthContext } from "../../Context/AuthContext";
import { CoursesContext } from "../../Context/CoursesContext/CoursesContext";
import { EnrollmentContext } from "../../Context/EnrollmentContext";
import "./Dashboard.css";

function Dashboard() {
  const { currentUser, userData, role } = useContext(AuthContext);
  const { courses } = useContext(CoursesContext);
  const { enrollments } = useContext(EnrollmentContext);

  if (!currentUser || role !== "instructor") {
    return <p>This page is for instructors only.</p>;
  }

  const myCourses = courses.filter(
    (course) => course.instructorId === currentUser.uid
  );

  const coursesWithCount = myCourses.map((course) => ({
    ...course,
    enrolledCount: enrollments.filter((e) => e.courseId === course.id).length,
  }));

  const totalStudents = enrollments.filter((e) =>
    myCourses.some((course) => course.id === e.courseId)
  ).length;

  async function handleDelete(courseId, title) {
    const confirmed = window.confirm(`Delete "${title}"? This cannot be undone.`);
    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "courses", courseId));
      // مفيش حاجة تانية نعملها: CoursesContext بيراقب Firestore وهيشيل الكورس من الشاشة لوحده
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="dashboard">
      <h1>Welcome, {userData?.name}</h1>

      <div className="dashboard-stats">
        <div className="stat-box">
          <h2>{myCourses.length}</h2>
          <p>My Courses</p>
        </div>
        <div className="stat-box">
          <h2>{totalStudents}</h2>
          <p>Total Enrollments</p>
        </div>
      </div>

      <div className="dashboard-header">
        <h2>My Courses</h2>
        <Link to="/instructor/courses/create">
          <button className="add-course-btn">+ Add New Course</button>
        </Link>
      </div>

      {coursesWithCount.length === 0 ? (
        <p className="empty-msg">You haven't created any courses yet.</p>
      ) : (
        <div className="dashboard-list">
          {coursesWithCount.map((course) => (
            <div className="dashboard-row" key={course.id}>
              <img src={course.thumbnail} alt={course.title}   onError={(e) => (e.target.style.visibility = "hidden")} />
              <div className="dashboard-row-info">
                <h3>{course.title}</h3>
                <p>{course.category} · {course.level}</p>
              </div>
              <span className="dashboard-count">
               <i class="fa-solid fa-users"></i> {course.enrolledCount} enrolled
              </span>
              <div className="dashboard-actions">
                <Link to={`/instructor/courses/${course.id}/edit`}>
                  <button className="edit-btn">Edit</button>
                </Link>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(course.id, course.title)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;