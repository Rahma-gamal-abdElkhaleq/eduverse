import React from 'react'
import  '../../components/CourseCard/CourseCard.css'
import { Link } from 'react-router-dom'
function CourseCard({course}) {
  
  return (
   <>
   
   <div className='card'>
    <img src={course.thumbnail} alt={course.title} loading="lazy" width="100%" height="150px" />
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