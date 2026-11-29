// data/coursesData.js
// بيانات وهمية مؤقتة — نفس شكل الـ Fields بالظبط اللي هنستخدمها في Firestore بعدين
// لما ندخل Firebase، هنستبدل الملف ده بـ courseService.js اللي بيجيب البيانات من الداتابيز


const coursesData = [
  {
    id: "course_001",
    title: "React Fundamentals",
    description:
      "Learn React from scratch: components, props, state, and hooks.",
    instructorId: "instructor_001",
    instructorName: "Ahmed Salah",
    thumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
    category: "Web Development",
    level: "beginner",
    duration: 10,
    rating: 4.8,
    studentsCount: 120,
    sections: [
      {
        title: "Introduction",
        lessons: [
          { title: "What is React?", videoUrl: "https://youtube.com/", duration: 5 },
          { title: "Setup & Installation", videoUrl: "https://youtube.com/", duration: 8 },
        ],
      },
      {
        title: "Components & Props",
        lessons: [
          { title: "Creating Components", videoUrl: "https://youtube.com/", duration: 10 },
          { title: "Passing Props", videoUrl: "https://youtube.com/", duration: 7 },
        ],
      },
    ],
  },
  {
    id: "course_002",
    title: "JavaScript Basics",
    description:
      "Master the fundamentals of JavaScript: variables, functions, and loops.",
    instructorId: "instructor_002",
    instructorName: "Sara Mostafa",
    thumbnail:
      "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=600",
    category: "Programming",
    level: "beginner",
    duration: 8,
    rating: 4.6,
    studentsCount: 95,
    sections: [
      {
        title: "Getting Started",
        lessons: [
          { title: "Variables & Data Types", videoUrl: "https://youtube.com/", duration: 6 },
          { title: "Functions", videoUrl: "https://youtube.com/", duration: 9 },
        ],
      },
    ],
  },
  {
    id: "course_003",
    title: "Advanced React Patterns",
    description:
      "Take your React skills to the next level with advanced patterns and performance tips.",
    instructorId: "instructor_001",
    instructorName: "Ahmed Salah",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600",
    category: "Web Development",
    level: "advanced",
    duration: 14,
    rating: 4.9,
    studentsCount: 60,
    sections: [
      {
        title: "Performance",
        lessons: [
          { title: "useMemo & useCallback", videoUrl: "https://youtube.com/", duration: 12 },
          { title: "Code Splitting", videoUrl: "https://youtube.com/", duration: 10 },
        ],
      },
    ],
  },
  {
    id: "course_004",
    title: "UI/UX Design Essentials",
    description:
      "Learn the core principles of UI/UX design to build user-friendly interfaces.",
    instructorId: "instructor_003",
    instructorName: "Mona Khaled",
    thumbnail:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600",
    category: "Design",
    level: "intermediate",
    duration: 12,
    rating: 4.7,
    studentsCount: 80,
    sections: [
      {
        title: "Design Principles",
        lessons: [
          { title: "Color Theory", videoUrl: "https://youtube.com/", duration: 8 },
          { title: "Typography", videoUrl: "https://youtube.com/", duration: 6 },
        ],
      },
    ],
  },
  {
    id: "course_005",
    title: "Python for Beginners",
    description:
      "Start your programming journey with Python: syntax, data structures, and basic projects.",
    instructorId: "instructor_002",
    instructorName: "Sara Mostafa",
    thumbnail:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600",
    category: "Programming",
    level: "beginner",
    duration: 9,
    rating: 4.5,
    studentsCount: 140,
    sections: [
      {
        title: "Python Basics",
        lessons: [
          { title: "Installing Python", videoUrl: "https://youtube.com/", duration: 4 },
          { title: "Variables & Loops", videoUrl: "https://youtube.com/", duration: 8 },
        ],
      },
    ],
  },
  {
    id: "course_006",
    title: "Mobile App Design with Figma",
    description:
      "Design beautiful, functional mobile app interfaces using Figma from scratch.",
    instructorId: "instructor_003",
    instructorName: "Mona Khaled",
    thumbnail:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600",
    category: "Design",
    level: "beginner",
    duration: 7,
    rating: 4.6,
    studentsCount: 55,
    sections: [
      {
        title: "Figma Basics",
        lessons: [
          { title: "Getting Around Figma", videoUrl: "https://youtube.com/", duration: 6 },
          { title: "Building Your First Screen", videoUrl: "https://youtube.com/", duration: 11 },
        ],
      },
    ],
  },
  {
    id: "course_007",
    title: "Node.js & Express Crash Course",
    description:
      "Build fast, scalable backend APIs using Node.js and Express.",
    instructorId: "instructor_004",
    instructorName: "Youssef Hany",
    thumbnail:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600",
    category: "Web Development",
    level: "intermediate",
    duration: 11,
    rating: 4.7,
    studentsCount: 70,
    sections: [
      {
        title: "Server Basics",
        lessons: [
          { title: "Setting Up Express", videoUrl: "https://youtube.com/", duration: 7 },
          { title: "Building REST APIs", videoUrl: "https://youtube.com/", duration: 13 },
        ],
      },
    ],
  },
  {
    id: "course_008",
    title: "Data Analysis with Excel",
    description:
      "Learn how to organize, analyze, and visualize data using Microsoft Excel.",
    instructorId: "instructor_004",
    instructorName: "Youssef Hany",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
    category: "Data Analysis",
    level: "beginner",
    duration: 6,
    rating: 4.4,
    studentsCount: 45,
    sections: [
      {
        title: "Excel Essentials",
        lessons: [
          { title: "Formulas & Functions", videoUrl: "https://youtube.com/", duration: 9 },
          { title: "Charts & Pivot Tables", videoUrl: "https://youtube.com/", duration: 10 },
        ],
      },
    ],
  },
  {
    id: "course_009",
    title: "Digital Marketing Fundamentals",
    description:
      "Understand the basics of digital marketing: SEO, social media, and paid ads.",
    instructorId: "instructor_005",
    instructorName: "Laila Fathy",
    thumbnail:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600",
    category: "Marketing",
    level: "beginner",
    duration: 8,
    rating: 4.5,
    studentsCount: 110,
    sections: [
      {
        title: "Marketing Basics",
        lessons: [
          { title: "What is Digital Marketing?", videoUrl: "https://youtube.com/", duration: 6 },
          { title: "Intro to SEO", videoUrl: "https://youtube.com/", duration: 9 },
        ],
      },
    ],
  },
  {
    id: "course_010",
    title: "Vue.js Crash Course",
    description:
      "Get up and running with Vue.js and build your first interactive web app.",
    instructorId: "instructor_001",
    instructorName: "Ahmed Salah",
    thumbnail:
      "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=600",
    category: "Web Development",
    level: "intermediate",
    duration: 9,
    rating: 4.6,
    studentsCount: 50,
    sections: [
      {
        title: "Vue Basics",
        lessons: [
          { title: "Vue Instance & Templates", videoUrl: "https://youtube.com/", duration: 8 },
          { title: "Components in Vue", videoUrl: "https://youtube.com/", duration: 10 },
        ],
      },
    ],
  },
  {
    id: "course_011",
    title: "Flutter for Beginners",
    description:
      "Build cross-platform mobile apps from a single codebase using Flutter and Dart.",
    instructorId: "instructor_004",
    instructorName: "Youssef Hany",
    thumbnail:
      "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=600",
    category: "Mobile Development",
    level: "beginner",
    duration: 13,
    rating: 4.6,
    studentsCount: 65,
    sections: [
      {
        title: "Dart & Flutter Basics",
        lessons: [
          { title: "Intro to Dart", videoUrl: "https://youtube.com/", duration: 7 },
          { title: "Building Your First Screen", videoUrl: "https://youtube.com/", duration: 12 },
        ],
      },
    ],
  },
  {
    id: "course_012",
    title: "Content Writing for Beginners",
    description:
      "Learn how to write clear, engaging content for blogs, websites, and social media.",
    instructorId: "instructor_005",
    instructorName: "Laila Fathy",
    thumbnail:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600",
    category: "Marketing",
    level: "beginner",
    duration: 5,
    rating: 4.3,
    studentsCount: 40,
    sections: [
      {
        title: "Writing Basics",
        lessons: [
          { title: "Finding Your Voice", videoUrl: "https://youtube.com/", duration: 5 },
          { title: "Structuring an Article", videoUrl: "https://youtube.com/", duration: 6 },
        ],
      },
    ],
  },
  {
    id: "course_013",
    title: "Branding & Visual Identity",
    description:
      "Learn how to build a strong brand identity through logos, color, and typography.",
    instructorId: "instructor_003",
    instructorName: "Mona Khaled",
    thumbnail:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600",
    category: "Design",
    level: "intermediate",
    duration: 10,
    rating: 4.8,
    studentsCount: 58,
    sections: [
      {
        title: "Brand Foundations",
        lessons: [
          { title: "What Makes a Brand?", videoUrl: "https://youtube.com/", duration: 7 },
          { title: "Designing a Logo", videoUrl: "https://youtube.com/", duration: 9 },
        ],
      },
    ],
  },
  {
    id: "course_014",
    title: "SQL for Data Analysis",
    description:
      "Learn how to query, filter, and analyze data using SQL from the ground up.",
    instructorId: "instructor_002",
    instructorName: "Sara Mostafa",
    thumbnail:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600",
    category: "Data Analysis",
    level: "beginner",
    duration: 7,
    rating: 4.5,
    studentsCount: 88,
    sections: [
      {
        title: "SQL Basics",
        lessons: [
          { title: "SELECT & WHERE", videoUrl: "https://youtube.com/", duration: 6 },
          { title: "JOINs Explained", videoUrl: "https://youtube.com/", duration: 10 },
        ],
      },
    ],
  },
  {
    id: "course_015",
    title: "Freelancing 101",
    description:
      "A practical guide to starting and growing a freelancing career online.",
    instructorId: "instructor_005",
    instructorName: "Laila Fathy",
    thumbnail:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600",
    category: "Marketing",
    level: "beginner",
    duration: 4,
    rating: 4.4,
    studentsCount: 100,
    sections: [
      {
        title: "Getting Started",
        lessons: [
          { title: "Choosing Your Niche", videoUrl: "https://youtube.com/", duration: 5 },
          { title: "Finding Your First Client", videoUrl: "https://youtube.com/", duration: 7 },
        ],
      },
    ],
  },
];
 
export default coursesData;
 






