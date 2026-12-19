import React from "react";
import "../MyCourseCard/MyCourseCard.css";

// true  = لو التقدم الحقيقي 0 (لسه مفيش مشغّل دروس)، نعرض نسبة تجريبية ثابتة عشان الشكل يبان
// false = نعرض التقدم الحقيقي بس (استخدميه لما نبني مشغّل الدروس)
const DEMO_PROGRESS = true;

// بيحوّل id الكورس لرقم ثابت بين 15 و85، فنفس الكورس ياخد نفس النسبة كل مرة
function getDemoProgress(courseId = "") {
  let hash = 0;
  for (const char of courseId) {
    hash = (hash * 31 + char.charCodeAt(0)) % 71;
  }
  return 15 + hash;
}

function MyCourseCard({ itemCourse }) {
  const completed = itemCourse.status === "completed";
  const realProgress = Number(itemCourse.progress) || 0;

  let progress = realProgress;
  if (completed) {
    progress = 100;
  } else if (DEMO_PROGRESS && realProgress === 0) {
    progress = getDemoProgress(itemCourse.id);
  }

  return (
    <div className="my_course_card">
      <img src={itemCourse.thumbnail} alt={itemCourse.title} loading="lazy" />

      <div className="card-content">
        <h3>{itemCourse.title}</h3>
        <p>{itemCourse.instructorName}</p>

        <div className="progress_info">
          <span>{completed ? "Completed" : "Progress"}</span>
          <span>{progress}%</span>
        </div>

        <div className="progress_bar_background">
          <div
            className={`progress_par_Fill ${completed ? "progress_done" : ""}`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default MyCourseCard;