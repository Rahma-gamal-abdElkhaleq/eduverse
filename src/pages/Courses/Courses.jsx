import React from 'react'
import CourseCard from '../../components/CourseCard/CourseCard'
import '../../pages/Courses/Courses.css'
import { useContext } from 'react'
import { CoursesContext } from '../../Context/CoursesContext/CoursesContext'
function Courses() {
const { courses } = useContext(CoursesContext)
    
  return (
    
    <>
    <div className="courses-container">

{courses.map((course)=>(
<CourseCard
key={course.id}
   course={course}
  
  />

  ))}

</div>

    </>
  )
}

export default Courses