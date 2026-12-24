# EduVerse 

A full-stack e-learning platform with **role-based access** for Students, Instructors, and Admins, built with React and Firebase.

🔗 **Live demo:** https://eduverse-rahma.vercel.app

<!-- SCREENSHOT: add the home page image here in step 3 -->

## Features

###  Student
- Browse the course catalog and view each course's sections and lessons
- Enroll in any course with one click
- "My Learning" page with In Progress / Completed filters

###  Instructor
- Dashboard with own courses and enrollment counts
- Create, edit, and delete courses (with sections and lessons)
- Can only manage their own courses

###  Admin
- Platform-wide statistics
- Manage users and change their roles
- Manage any course

### General
- Dark mode, responsive design, and an animated landing page
- Real-time updates (no page refresh needed)
- Protected routes based on user role

## Security

Authorization is enforced on the server with **Firestore Security Rules** (see [`firestore.rules`](./firestore.rules)), not only in the UI:
- Users can register only as `student` or `instructor`; only an Admin can change roles
- Instructors can create, update, and delete only their own courses
- Students can enroll only themselves

## Tech Stack

React 19 · Vite · React Router · Context API · Custom Hooks · Firebase (Authentication + Firestore) · Vercel

## Getting Started

```bash
git clone https://github.com/Rahma-gamal-abdElkhaleq/eduverse.git
cd eduverse
npm install
```

Create a `.env.local` file (see `.env.example`) with your Firebase web app config, then run:

```bash
npm run dev
```

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Student | STUDENT_EMAIL | STUDENT_PASSWORD |
| Instructor | INSTRUCTOR_EMAIL | INSTRUCTOR_PASSWORD |

> Course progress in the demo is **simulated** until a lesson player is implemented.

## What I Learned

Designing a Firestore data model, enforcing permissions with Security Rules, structuring a React app with Context and custom hooks, and deploying with environment variables on Vercel.

## Author

**Rahma Gamal** · [LinkedIn](www.linkedin.com/in/rahma-gamal-542464350) · [GitHub](https://github.com/Rahma-gamal-abdElkhaleq)