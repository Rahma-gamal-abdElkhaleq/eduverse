import React from 'react'
import  '../MyCourseCard/MyCourseCard.css'
function MyCourseCard({itemCourse}) {
   
  return (
    <>
   <div className="my_course_card">
  <img src={itemCourse.thumbnail} alt={itemCourse.title}  loading="lazy" width="100%" height="150px"/>
  
  <div className="card-content">
    <h3>{itemCourse.title}</h3>
    <p>{itemCourse.instructorName}</p>
    <div className="progress_bar_background">
      <div className="progress_par_Fill" style={{ width: `${itemCourse.progress}%` }}></div>
    </div>
  </div>
</div>
    </>
  )
}

export default MyCourseCard