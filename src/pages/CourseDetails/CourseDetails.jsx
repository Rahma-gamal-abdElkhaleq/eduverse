import React from 'react'
import { useParams } from 'react-router-dom'
import coursesData from '../../data/coursesData';
import "../../pages/CourseDetails/CourseDetails.css";
import { useContext } from 'react';
import { EnrollmentContext } from '../../Context/EnrollmentContext';
import { AuthContext } from '../../Context/AuthContext';
import { CoursesContext } from '../../Context/CoursesContext/CoursesContext';
import { Link } from 'react-router-dom';
function CourseDetails() {
  const param = useParams();
   const {enrollInCourse, isEnrolled }=useContext(EnrollmentContext)
   const { courses } = useContext(CoursesContext)
     const course = courses.find((item) => item.id === param.id);
const { currentUser, userData, role } = useContext(AuthContext);
 
   const enrolled = currentUser ? isEnrolled(currentUser.uid, course.id) : false

function handleClick() {
  enrollInCourse(currentUser.uid, course)
}
  return (
    <>
      <div className="header">
        <img src={course.thumbnail}
  alt={course.title}
  width="800"
  height="320"
  fetchPriority="high" />

        <h1>{course.title}</h1>
        <p className="instructor">By {course.instructorName}</p>
        <div className="tags">
          <span className="tag">{course.category}</span>
          <span className="tag">{course.level}</span>
        </div>
      </div>

      <div className="stats">
        <span><i class="fa-solid fa-stopwatch"></i> {course.duration}h</span>
        <span><i class="fa-solid fa-star"></i> {course.rating}</span>
        <span><i class="fa-solid fa-users"></i> {course.studentsCount} Students</span>
      </div>

      <div className="description-section">
        <h2>About This Course</h2>
        <p>{course.description}</p>
      </div>

      <div className="curriculum-section">
        <h2>Course Content</h2>

        {course.sections.map((sectionItem, index) => (
          <div className="section" key={index}>
            <h3>{sectionItem.title}</h3>

            {sectionItem.lessons.map((lessonItem, lessonIndex) => (
              <div className="lesson" key={lessonIndex}>
                <p className="lesson-title"><i class="fa-solid fa-play"></i>{lessonItem.title}</p>
                <span className="lesson-duration">{lessonItem.duration} min</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    <div className="enrollButton">
  {!currentUser ? (
    <Link to="/login">
      <button>Login to Enroll</button>
    </Link>
  ) : role === "student" ? (
    <button onClick={handleClick} disabled={enrolled}>
      {enrolled ? "Enrolled" : "Enroll Now"}
    </button>
  ) : role === "admin" || currentUser.uid === course.instructorId ? (
    <Link to={`/instructor/courses/${course.id}/edit`}>
      <button>Edit Course</button>
    </Link>
  ) : null}
</div>
    </>
  )
}

export default CourseDetails
