// data/enrollmentsData.js
// بيانات وهمية مؤقتة لتسجيلات الطلاب في الكورسات — نفس شكل enrollments collection في Firestore
// ملاحظة: userId لازم يطابق uid في usersData.js، وcourseId لازم يطابق id في coursesData.js

const enrollmentsData = [
  // ---------- Rahma Adel (student_001) ----------
  {
    id: "enrollment_001",
    userId: "student_001",
    courseId: "course_001", // React Fundamentals
    courseName: "React Fundamentals",
    enrolledAt: "2025-04-01",
    progress: 65,
    status: "active",
  },
  {
    id: "enrollment_002",
    userId: "student_001",
    courseId: "course_004", // UI/UX Design Essentials
    courseName: "UI/UX Design Essentials",
    enrolledAt: "2025-04-10",
    progress: 30,
    status: "active",
  },

  // ---------- Omar Tarek (student_002) ----------
  {
    id: "enrollment_003",
    userId: "student_002",
    courseId: "course_002", // JavaScript Basics
    courseName: "JavaScript Basics",
    enrolledAt: "2025-03-20",
    progress: 100,
    status: "completed",
  },
  {
    id: "enrollment_004",
    userId: "student_002",
    courseId: "course_007", // Node.js & Express Crash Course
    courseName: "Node.js & Express Crash Course",
    enrolledAt: "2025-04-15",
    progress: 20,
    status: "active",
  },

  // ---------- Nour Hossam (student_003) ----------
  {
    id: "enrollment_005",
    userId: "student_003",
    courseId: "course_006", // Mobile App Design with Figma
    courseName: "Mobile App Design with Figma",
    enrolledAt: "2025-04-05",
    progress: 45,
    status: "active",
  },
  {
    id: "enrollment_006",
    userId: "student_003",
    courseId: "course_013", // Branding & Visual Identity
    courseName: "Branding & Visual Identity",
    enrolledAt: "2025-04-18",
    progress: 10,
    status: "active",
  },
  {
    id: "enrollment_007",
    userId: "student_003",
    courseId: "course_009", // Digital Marketing Fundamentals
    courseName: "Digital Marketing Fundamentals",
    enrolledAt: "2025-03-28",
    progress: 80,
    status: "active",
  },

  // ---------- Karim Nabil (student_004) ----------
  {
    id: "enrollment_008",
    userId: "student_004",
    courseId: "course_005", // Python for Beginners
    courseName: "Python for Beginners",
    enrolledAt: "2025-03-15",
    progress: 100,
    status: "completed",
  },
  {
    id: "enrollment_009",
    userId: "student_004",
    courseId: "course_014", // SQL for Data Analysis
    courseName: "SQL for Data Analysis",
    enrolledAt: "2025-04-20",
    progress: 5,
    status: "active",
  },

  // ---------- Yara Emad (student_005) ----------
  {
    id: "enrollment_010",
    userId: "student_005",
    courseId: "course_001", // React Fundamentals
    courseName: "React Fundamentals",
    enrolledAt: "2025-04-08",
    progress: 50,
    status: "active",
  },
  {
    id: "enrollment_011",
    userId: "student_005",
    courseId: "course_003", // Advanced React Patterns
    courseName: "Advanced React Patterns",
    enrolledAt: "2025-04-22",
    progress: 15,
    status: "active",
  },

  // ---------- Hassan Ali (student_006) ----------
  {
    id: "enrollment_012",
    userId: "student_006",
    courseId: "course_011", // Flutter for Beginners
    courseName: "Flutter for Beginners",
    enrolledAt: "2025-03-30",
    progress: 70,
    status: "active",
  },
  {
    id: "enrollment_013",
    userId: "student_006",
    courseId: "course_015", // Freelancing 101
    courseName: "Freelancing 101",
    enrolledAt: "2025-04-25",
    progress: 100,
    status: "completed",
  },
  {
    id: "enrollment_014",
    userId: "student_006",
    courseId: "course_008", // Data Analysis with Excel
    courseName: "Data Analysis with Excel",
    enrolledAt: "2025-04-12",
    progress: 40,
    status: "active",
  },
];

export default enrollmentsData;
