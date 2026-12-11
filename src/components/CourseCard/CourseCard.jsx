import React from 'react'
import  '../../components/CourseCard/CourseCard.css'
import { Link } from 'react-router-dom'
function CourseCard({ course, priority = false }) {
  
  return (
   <>
   
   <div className='card'>
    <img src={course.thumbnail}
    alt={course.title}
    width="600"
    height="400"
    loading={priority ? "eager" : "lazy"}
    fetchPriority={priority ? "high" : "auto"} />
    <h3>{course.title}</h3>
    <p>{course.description}</p>
    <p>{course.instructorName}</p>
    <p>{course.category}</p>
    <Link to={`/courses/${course.id}`} >
  <button>View Course</button>
</Link>
   </div>
 
    
  
   </>
  )
}
  
export default CourseCard