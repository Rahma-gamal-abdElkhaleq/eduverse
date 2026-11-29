// data/usersData.js
// بيانات وهمية مؤقتة لكل المستخدمين — نفس شكل users collection في Firestore
// ملاحظة مهمة: الـ uid بتاع كل instructor هنا لازم يطابق تمامًا instructorId
// المستخدم في coursesData.js

const usersData = [
  // ------------------ Instructors ------------------
  {
    uid: "instructor_001",
    name: "Ahmed Salah",
    email: "ahmed.salah@eduverse.com",
    role: "instructor",
    photoURL: "https://randomuser.me/api/portraits/men/32.jpg",
    bio: "Front-end engineer specialized in React with 6 years of teaching experience.",
    createdAt: "2025-01-10",
  },
  {
    uid: "instructor_002",
    name: "Sara Mostafa",
    email: "sara.mostafa@eduverse.com",
    role: "instructor",
    photoURL: "https://randomuser.me/api/portraits/women/44.jpg",
    bio: "Software engineer teaching programming fundamentals and data analysis.",
    createdAt: "2025-01-15",
  },
  {
    uid: "instructor_003",
    name: "Mona Khaled",
    email: "mona.khaled@eduverse.com",
    role: "instructor",
    photoURL: "https://randomuser.me/api/portraits/women/68.jpg",
    bio: "UI/UX designer passionate about teaching design fundamentals and branding.",
    createdAt: "2025-02-01",
  },
  {
    uid: "instructor_004",
    name: "Youssef Hany",
    email: "youssef.hany@eduverse.com",
    role: "instructor",
    photoURL: "https://randomuser.me/api/portraits/men/51.jpg",
    bio: "Backend & mobile developer, building practical courses for real-world skills.",
    createdAt: "2025-02-10",
  },
  {
    uid: "instructor_005",
    name: "Laila Fathy",
    email: "laila.fathy@eduverse.com",
    role: "instructor",
    photoURL: "https://randomuser.me/api/portraits/women/22.jpg",
    bio: "Digital marketing consultant helping students build online careers.",
    createdAt: "2025-02-20",
  },

  // ------------------ Students ------------------
  {
    uid: "student_001",
    name: "Rahma Adel",
    email: "rahma.adel@example.com",
    role: "student",
    photoURL: "https://randomuser.me/api/portraits/women/12.jpg",
    createdAt: "2025-03-01",
  },
  {
    uid: "student_002",
    name: "Omar Tarek",
    email: "omar.tarek@example.com",
    role: "student",
    photoURL: "https://randomuser.me/api/portraits/men/15.jpg",
    createdAt: "2025-03-05",
  },
  {
    uid: "student_003",
    name: "Nour Hossam",
    email: "nour.hossam@example.com",
    role: "student",
    photoURL: "https://randomuser.me/api/portraits/women/25.jpg",
    createdAt: "2025-03-10",
  },
  {
    uid: "student_004",
    name: "Karim Nabil",
    email: "karim.nabil@example.com",
    role: "student",
    photoURL: "https://randomuser.me/api/portraits/men/40.jpg",
    createdAt: "2025-03-15",
  },
  {
    uid: "student_005",
    name: "Yara Emad",
    email: "yara.emad@example.com",
    role: "student",
    photoURL: "https://randomuser.me/api/portraits/women/50.jpg",
    createdAt: "2025-03-20",
  },
  {
    uid: "student_006",
    name: "Hassan Ali",
    email: "hassan.ali@example.com",
    role: "student",
    photoURL: "https://randomuser.me/api/portraits/men/60.jpg",
    createdAt: "2025-03-25",
  },

  // ------------------ Admin ------------------
  {
    uid: "admin_001",
    name: "EduVerse Admin",
    email: "admin@eduverse.com",
    role: "admin",
    photoURL: "https://randomuser.me/api/portraits/lego/1.jpg",
    createdAt: "2025-01-01",
  },
];

export default usersData;
