import React, { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";
import { CoursesContext } from "../../Context/CoursesContext/CoursesContext";
import CourseCard from "../../components/CourseCard/CourseCard";
import Reveal from "../../components/Reveal/Reveal";
import "./Home.css";

// ---------- بيانات ثابتة للأقسام ----------
const features = [
  {
    icon: "fa-laptop-code",
    title: "Learn Your Way",
    text: "Study anytime, anywhere, at your own pace with structured video lessons.",
  },
  {
    icon: "fa-chalkboard-user",
    title: "Expert Instructors",
    text: "Courses created by instructors who teach what they practice every day.",
  },
  {
    icon: "fa-chart-line",
    title: "Track Your Progress",
    text: "See exactly how far you've come in every course you enroll in.",
  },
  {
    icon: "fa-layer-group",
    title: "Structured Content",
    text: "Every course is organized into clear sections and bite-sized lessons.",
  },
];

const steps = [
  { title: "Create an account", text: "Sign up for free as a student or an instructor." },
  { title: "Pick a course", text: "Browse the catalog and enroll in what interests you." },
  { title: "Learn and grow", text: "Follow the lessons and watch your progress climb." },
];

const categoryIcons = {
  "Web Development": "fa-code",
  Programming: "fa-terminal",
  Design: "fa-palette",
  "Data Analysis": "fa-chart-pie",
  "Mobile Development": "fa-mobile-screen",
  Marketing: "fa-bullhorn",
};

// ---------- رقم بيعدّ من صفر لحد القيمة لما يظهر على الشاشة ----------
function CountUp({ end }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    let frame;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 1500;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          setValue(Math.round(end * progress));
          if (progress < 1) frame = requestAnimationFrame(tick);
        }

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end]);

  return <span ref={ref}>{value}</span>;
}

// ---------- الصفحة ----------
function Home() {
  const { currentUser } = useContext(AuthContext);
  const { courses } = useContext(CoursesContext);

  // الأرقام الحقيقية من الكورسات
  const categories = [...new Set(courses.map((course) => course.category))]; // Set بتشيل التكرار

  let totalLessons = 0;
  let totalHours = 0;
  courses.forEach((course) => {
    totalHours += Number(course.duration) || 0;
    (course.sections || []).forEach((section) => {
      totalLessons += section.lessons.length;
    });
  });

  // أعلى 3 كورسات تقييمًا (بنعمل نسخة [...courses] عشان الترتيب ما يغيّرش الأصل)
  const featured = [...courses]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const stats = [
    { label: "Courses", value: courses.length },
    { label: "Categories", value: categories.length },
    { label: "Lessons", value: totalLessons },
    { label: "Hours of Content", value: totalHours },
  ];

  return (
    <div className="home">
      {/* ========== Hero ========== */}
      <section className="hero">
        <div className="hero-blob hero-blob-1"></div>
        <div className="hero-blob hero-blob-2"></div>

        <div className="home-container hero-inner">
          <div className="hero-content">
            <span className="hero-badge"><i class="fa-solid fa-graduation-cap"></i> Learn without limits</span>
            <h1>
              Grow your skills with <span className="hero-highlight">EduVerse</span>
            </h1>
            <p>
              A modern learning platform where students discover great courses and
              instructors share their knowledge with the world.
            </p>
            <div className="hero-buttons">
              <Link to="/courses" className="home-btn-primary">
                Explore Courses
              </Link>
              {!currentUser && (
                <Link to="/register" className="home-btn-outline">
                  Join for free
                </Link>
              )}
            </div>
          </div>

          <div className="hero-visual">
            <div className="float-card float-card-1">
              <div className="float-icon"><i class="fa-brands fa-react"></i></div>
              <div>
                <p className="float-title">React Fundamentals</p>
                <p className="float-sub"><i class="fa-solid fa-star"></i> 4.8 · Beginner</p>
              </div>
            </div>

            <div className="float-card float-card-2">
              <p className="float-title">Your progress</p>
              <div className="float-bar">
                <div className="float-bar-fill"></div>
              </div>
              <p className="float-sub">65% completed</p>
            </div>

            <div className="float-card float-card-3">
              <div className="float-icon"><i class="fa-solid fa-users"></i></div>
              <div>
                <p className="float-title">Join learners</p>
                <p className="float-sub">from all over the world</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== Stats ========== */}
      <section className="home-stats">
        <div className="home-container home-stats-grid">
          {stats.map((stat) => (
            <div className="home-stat" key={stat.label}>
              <h2>
                <CountUp end={stat.value} />
              </h2>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== Features ========== */}
      <section className="home-section">
        <div className="home-container">
          <Reveal>
            <div className="home-section-head">
              <span className="home-eyebrow">Why EduVerse</span>
              <h2>Everything you need to learn</h2>
              <p>A simple, focused experience built around you.</p>
            </div>
          </Reveal>

          <div className="features-grid">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 100}>
                <div className="feature-card">
                  <div className="feature-icon">
                    <i className={`fa-solid ${feature.icon}`}></i>
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Categories ========== */}
      {categories.length > 0 && (
        <section className="home-section home-section-alt">
          <div className="home-container">
            <Reveal>
              <div className="home-section-head">
                <span className="home-eyebrow">Categories</span>
                <h2>Explore by topic</h2>
                <p>Find the subject you want to master.</p>
              </div>
            </Reveal>

            <div className="categories-grid">
              {categories.map((category, index) => (
                <Reveal key={category} delay={index * 80}>
                  <Link to="/courses" className="category-card">
                    <div className="category-icon">
                      <i
                        className={`fa-solid ${categoryIcons[category] || "fa-book-open"}`}
                      ></i>
                    </div>
                    <h3>{category}</h3>
                    <p>
                      {courses.filter((course) => course.category === category).length}{" "}
                      courses
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========== Featured Courses ========== */}
      {featured.length > 0 && (
        <section className="home-section">
          <div className="home-container">
            <Reveal>
              <div className="home-section-head">
                <span className="home-eyebrow">Top Rated</span>
                <h2>Featured courses</h2>
                <p>Hand-picked by our learners' ratings.</p>
              </div>
            </Reveal>

            <div className="home-courses-grid">
              {featured.map((course, index) => (
                <Reveal key={course.id} delay={index * 120}>
                  <CourseCard course={course} />
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="home-center">
                <Link to="/courses" className="home-btn-outline">
                  View all courses →
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ========== How it works ========== */}
      <section className="home-section home-section-alt">
        <div className="home-container">
          <Reveal>
            <div className="home-section-head">
              <span className="home-eyebrow">How it works</span>
              <h2>Start in three simple steps</h2>
            </div>
          </Reveal>

          <div className="steps-grid">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 150}>
                <div className="step-card">
                  <div className="step-number">{index + 1}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Call to action ========== */}
      <section className="home-section">
        <div className="home-container">
          <Reveal>
            <div className="home-cta">
              <h2>Ready to start learning?</h2>
              <p>
                {currentUser
                  ? "Pick up where you left off or discover something new."
                  : "Create your free account today and join the community."}
              </p>
              <Link
                to={currentUser ? "/courses" : "/register"}
                className="home-cta-btn"
              >
                {currentUser ? "Browse Courses" : "Get Started"}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Home;