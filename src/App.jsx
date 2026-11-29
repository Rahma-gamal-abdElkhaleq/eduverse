import Navbare from "./components/NavBare/Navbare";
import Home from "./pages/home/Home"
import Courses from './pages/Courses/Courses'
import { BrowserRouter,  Route,Routes  } from "react-router-dom";
import Register from "./pages/Register/Register";
import Login from "./pages/Login/Login";
import CourseDetails from "./pages/CourseDetails/CourseDetails";
import { EnrollmentProvider } from "./Context/EnrollmentContext";
import MyCourses from "./pages/MyCourses/MyCourses";
import { AuthProvider } from "./Context/AuthContext";
import { CoursesProvider } from "./Context/CoursesContext/CoursesContext";
import InstructorDashboard from "./pages/Instructor/Dashboard";
import CreateCourse from "./pages/Instructor/CreateCourse";
import EditCourse from "./pages/Instructor/EditCourse";
import Admindashboard from "./pages/Admin/Admindashboard";
import ManageUsers from "./pages/Admin/ManageUsers";
import ManageCourses from "./pages/Admin/ManageCourses";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
function App() {
  return (
    <AuthProvider>
       <CoursesProvider>
    <EnrollmentProvider>
    <BrowserRouter>
    <Navbare/>
    <Routes>
    <Route exact path='/' element={<Home></Home>}/>
    <Route exact path='/courses' element={<Courses></Courses>}/>
    <Route exact path='/login' element={<Login></Login>}/>
    <Route exact path='/register' element={<Register></Register>}/>
    <Route exact path='/courses/:id' element={<CourseDetails></CourseDetails>}/>

    <Route exact path='/MyCourses' element={
      <ProtectedRoute allowedRoles={["student"]}>
        <MyCourses></MyCourses>
      </ProtectedRoute>
    }/>

    <Route path='/instructor' element={
      <ProtectedRoute allowedRoles={["instructor"]}>
        <InstructorDashboard />
      </ProtectedRoute>
    } />
    <Route path='/instructor/courses/create' element={
      <ProtectedRoute allowedRoles={["instructor"]}>
        <CreateCourse />
      </ProtectedRoute>
    } />
    <Route path='/instructor/courses/:id/edit' element={
      <ProtectedRoute allowedRoles={["instructor", "admin"]}>
        <EditCourse />
      </ProtectedRoute>
    } />

    <Route path='/admin' element={
      <ProtectedRoute allowedRoles={["admin"]}>
        <Admindashboard />
      </ProtectedRoute>
    } />
    <Route path='/admin/users' element={
      <ProtectedRoute allowedRoles={["admin"]}>
        <ManageUsers />
      </ProtectedRoute>
    } />
    <Route path='/admin/courses' element={
      <ProtectedRoute allowedRoles={["admin"]}>
        <ManageCourses />
      </ProtectedRoute>
    } />
</Routes>
    </BrowserRouter>


   
   </EnrollmentProvider>  
   </CoursesProvider>
   </AuthProvider> 
 
  );
}

export default App;