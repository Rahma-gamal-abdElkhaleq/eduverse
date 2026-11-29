
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { EnrollmentContext } from "../../Context/EnrollmentContext";
import { AuthContext } from "../../Context/AuthContext";
import { CoursesContext } from "../../Context/CoursesContext/CoursesContext";
import MyCourseCard from "../../components/MyCourseCard/MyCourseCard";
import "./MyCourses.css";

function MyCourses() {
  const { enrollments } = useContext(EnrollmentContext);
  const { currentUser, userData } = useContext(AuthContext);
  const { courses } = useContext(CoursesContext);
  const [filter, setFilter] = useState("all"); // all | active | completed

  if (!currentUser) {
    return <p>Please login to view this page.</p>;
  }

  // تسجيلات الطالب الحالي بس
  const myEnrollments = enrollments.filter(
    (item) => item.userId === currentUser.uid
  );

  // ندمج كل تسجيل مع بيانات الكورس، ونشيل أي كورس اتحذف
  const myCourses = myEnrollments
    .map((enrollment) => {
      const courseDetails = courses.find(
        (course) => course.id === enrollment.courseId
      );
      return {
        ...courseDetails,
        progress: enrollment.progress,
        status: enrollment.status,
      };
    })
    .filter((item) => item.id);

  const activeCount = myCourses.filter((c) => c.status !== "completed").length;
  const completedCount = myCourses.filter((c) => c.status === "completed").length;

  // الكورسات اللي هتتعرض حسب التاب المختار
  const visibleCourses = myCourses.filter((course) => {
    if (filter === "active") return course.status !== "completed";
    if (filter === "completed") return course.status === "completed";
    return true;
  });

  const tabs = [
    { key: "all", label: `All (${myCourses.length})` },
    { key: "active", label: `In Progress (${activeCount})` },
    { key: "completed", label: `Completed (${completedCount})` },
  ];

  return (
    <div className="my-courses-page">
      <div className="my-courses-header">
        <h1>My Learning</h1>
        <p>
          Welcome back{userData?.name ? `, ${userData.name}` : ""}. Keep going, you're
          doing great!
        </p>
      </div>

      {myCourses.length === 0 ? (
        <div className="my-courses-empty">
          <div className="my-courses-empty-icon">📚</div>
          <h2>You haven't enrolled in any course yet</h2>
          <p>Browse the catalog and start your learning journey today.</p>
          <Link to="/courses" className="my-courses-browse-btn">
            Browse Courses
          </Link>
        </div>
      ) : (
        <>
          <div className="my-courses-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`my-courses-tab ${filter === tab.key ? "my-courses-tab-active" : ""}`}
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {visibleCourses.length === 0 ? (
            <p className="my-courses-none">Nothing here yet.</p>
          ) : (
            <div className="my-courses-grid">
              {visibleCourses.map((item) => (
                <MyCourseCard key={item.id} itemCourse={item} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default MyCourses;