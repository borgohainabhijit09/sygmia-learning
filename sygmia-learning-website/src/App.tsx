import { Routes, Route } from 'react-router-dom';
import { PublicLayout } from './layouts/PublicLayout';
import { StudentLayout } from './layouts/StudentLayout';
import { AdminLayout } from './layouts/AdminLayout';

import { Home } from './pages/Home';
import { Courses } from './pages/Courses';
import { CourseDetails } from './pages/CourseDetails';
import { Internships } from './pages/Internships';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';

import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentCourseView } from './pages/student/StudentCourseView';
import { StudentAssignments } from './pages/student/StudentAssignments';
import { StudentAttendance } from './pages/student/StudentAttendance';
import { StudentCourses } from './pages/student/StudentCourses';
import { StudentProjects } from './pages/student/StudentProjects';
import { StudentFees } from './pages/student/StudentFees';
import { StudentProfile } from './pages/student/StudentProfile';

import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminStudents } from './pages/admin/AdminStudents';
import { AdminProgress } from './pages/admin/AdminProgress';
import { AdminAttendance } from './pages/admin/AdminAttendance';
import { AdminFees } from './pages/admin/AdminFees';
import { AdminPasswordReset } from './pages/admin/AdminPasswordReset';
import { AdminProfile } from './pages/admin/AdminProfile';
import { AdminCourses } from './pages/admin/AdminCourses';
import { AdminCourseBuilder } from './pages/admin/AdminCourseBuilder';

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      <Route path="/login" element={<Login />} />

      <Route path="/student" element={<StudentLayout />}>
        <Route index element={<StudentDashboard />} />
        <Route path="attendance" element={<StudentAttendance />} />
        <Route path="assignments" element={<StudentAssignments />} />
        <Route path="courses" element={<StudentCourses />} />
        <Route path="projects" element={<StudentProjects />} />
        <Route path="fees" element={<StudentFees />} />
        <Route path="profile" element={<StudentProfile />} />
        <Route path="courses/:id/learn" element={<StudentCourseView />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="students" element={<AdminStudents />} />
        <Route path="courses">
          <Route index element={<AdminCourses />} />
          <Route path="new" element={<AdminCourseBuilder />} />
          <Route path=":id" element={<AdminCourseBuilder />} />
        </Route>
        <Route path="progress" element={<AdminProgress />} />
        <Route path="attendance" element={<AdminAttendance />} />
        <Route path="fees" element={<AdminFees />} />
        <Route path="password-reset" element={<AdminPasswordReset />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>
    </Routes>
  );
}

export default App;
