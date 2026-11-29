import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";
import { CoursesContext } from "../../Context/CoursesContext/CoursesContext";
import { EnrollmentContext } from "../../Context/EnrollmentContext";
import { useUsers } from "../../hooks/useUsers";
import "./Admin.css";

function Admindashboard() {
  const { currentUser, role } = useContext(AuthContext);
  const { courses } = useContext(CoursesContext);
  const { enrollments } = useContext(EnrollmentContext);
  const users = useUsers();

  if (!currentUser || role !== "admin") {
    return <p>This page is for admins only.</p>;
  }

  const stats = [
    { label: "Total Users", value: users.length },
    { label: "Students", value: users.filter((u) => u.role === "student").length },
    { label: "Instructors", value: users.filter((u) => u.role === "instructor").length },
    { label: "Courses", value: courses.length },
    { label: "Enrollments", value: enrollments.length },
  ];

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>

      <div className="admin-stats">
        {stats.map((stat) => (
          <div className="admin-stat" key={stat.label}>
            <h2>{stat.value}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="admin-links">
        <Link to="/admin/users">
          <button className="admin-link-btn">Manage Users</button>
        </Link>
        <Link to="/admin/courses">
          <button className="admin-link-btn">Manage Courses</button>
        </Link>
      </div>
    </div>
  );
}

export default Admindashboard;