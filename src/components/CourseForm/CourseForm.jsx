import React, { useState } from "react";
import "./CourseForm.css";

// الفورم ده بيتستخدم في Create و Edit
// initialData: بيانات الكورس (في حالة التعديل بس)
// onSubmit: دالة بتستلم البيانات النظيفة وتحفظها (الأب هو اللي يقرر يعمل addDoc ولا updateDoc)
function CourseForm({ initialData, onSubmit, submitLabel, saving, error }) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [category, setCategory] = useState(initialData?.category || "Web Development");
  const [level, setLevel] = useState(initialData?.level || "beginner");
  const [duration, setDuration] = useState(initialData?.duration || "");
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || "");
  const [sections, setSections] = useState(initialData?.sections || []);

  // ---------- دوال الأقسام والدروس ----------
  // كلها بتعمل نسخة جديدة من الـ Array (map / filter / spread)، مش بتعدّل على القديمة مباشرة

  function addSection() {
    setSections([...sections, { title: "", lessons: [] }]);
  }

  function updateSectionTitle(sIndex, value) {
    setSections(
      sections.map((section, i) =>
        i === sIndex ? { ...section, title: value } : section
      )
    );
  }

  function removeSection(sIndex) {
    setSections(sections.filter((_, i) => i !== sIndex));
  }

  function addLesson(sIndex) {
    setSections(
      sections.map((section, i) =>
        i === sIndex
          ? {
              ...section,
              lessons: [...section.lessons, { title: "", videoUrl: "", duration: "" }],
            }
          : section
      )
    );
  }

  function updateLesson(sIndex, lIndex, field, value) {
    setSections(
      sections.map((section, i) =>
        i === sIndex
          ? {
              ...section,
              lessons: section.lessons.map((lesson, j) =>
                j === lIndex ? { ...lesson, [field]: value } : lesson
              ),
            }
          : section
      )
    );
  }

  function removeLesson(sIndex, lIndex) {
    setSections(
      sections.map((section, i) =>
        i === sIndex
          ? { ...section, lessons: section.lessons.filter((_, j) => j !== lIndex) }
          : section
      )
    );
  }

  // ---------- الإرسال ----------
  function handleSubmit(e) {
    e.preventDefault();

    // نشيل الأقسام والدروس الفاضية، ونحوّل مدة الدرس لرقم
    const cleanSections = sections
      .filter((section) => section.title.trim() !== "")
      .map((section) => ({
        title: section.title,
        lessons: section.lessons
          .filter((lesson) => lesson.title.trim() !== "")
          .map((lesson) => ({
            title: lesson.title,
            videoUrl: lesson.videoUrl,
            duration: Number(lesson.duration) || 0,
          })),
      }));

    onSubmit({
      title,
      description,
      category,
      level,
      duration: Number(duration),
      thumbnail,
      sections: cleanSections,
    });
  }

  return (
    <div className="course-form-page">
      <form className="course-form" onSubmit={handleSubmit}>
        <h2>{submitLabel}</h2>

        {error && <p className="course-form-error">{error}</p>}

        <input
          type="text"
          placeholder="Course Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Course Description"
          rows="4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Web Development</option>
          <option>Programming</option>
          <option>Design</option>
          <option>Data Analysis</option>
          <option>Mobile Development</option>
          <option>Marketing</option>
        </select>

        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>

        <input
          type="number"
          min="1"
          placeholder="Duration (hours)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          required
        />

        <input
          type="url"
          placeholder="Thumbnail image URL (https://...)"
          value={thumbnail}
          onChange={(e) => setThumbnail(e.target.value)}
          required
        />

        {/* ---------- Course Content ---------- */}
        <h3 className="course-form-subtitle">Course Content</h3>

        {sections.map((section, sIndex) => (
          <div className="section-box" key={sIndex}>
            <div className="section-box-header">
              <input
                type="text"
                placeholder={`Section ${sIndex + 1} title`}
                value={section.title}
                onChange={(e) => updateSectionTitle(sIndex, e.target.value)}
              />
              <button
                type="button"
                className="remove-btn"
                onClick={() => removeSection(sIndex)}
              >
                ✕
              </button>
            </div>

            {section.lessons.map((lesson, lIndex) => (
              <div className="lesson-box" key={lIndex}>
                <input
                  type="text"
                  placeholder="Lesson title"
                  value={lesson.title}
                  onChange={(e) => updateLesson(sIndex, lIndex, "title", e.target.value)}
                />
                <input
                  type="url"
                  placeholder="Video URL"
                  value={lesson.videoUrl}
                  onChange={(e) => updateLesson(sIndex, lIndex, "videoUrl", e.target.value)}
                />
                <input
                  type="number"
                  min="1"
                  placeholder="Min"
                  className="lesson-duration-input"
                  value={lesson.duration}
                  onChange={(e) => updateLesson(sIndex, lIndex, "duration", e.target.value)}
                />
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeLesson(sIndex, lIndex)}
                >
                  ✕
                </button>
              </div>
            ))}

            <button
              type="button"
              className="secondary-btn"
              onClick={() => addLesson(sIndex)}
            >
              + Add Lesson
            </button>
          </div>
        ))}

        <button type="button" className="secondary-btn" onClick={addSection}>
          + Add Section
        </button>

        <button type="submit" className="submit-btn" disabled={saving}>
          {saving ? "Saving..." : submitLabel}
        </button>
      </form>
    </div>
  );
}

export default CourseForm;