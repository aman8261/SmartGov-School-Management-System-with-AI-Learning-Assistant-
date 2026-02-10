import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import SchoolLogin from './pages/auth/SchoolLogin';
import TeacherLogin from './pages/auth/TeacherLogin';
import StudentLogin from './pages/auth/StudentLogin';
import MainLayout from './layout/MainLayout';
import SchoolDashboard from './pages/school/SchoolDashboard';
import StudentProfile from './pages/school/StudentProfile';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import ClassManager from './pages/teacher/ClassManager';
import StudentDashboard from './pages/student/StudentDashboard';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          {/* Auth Routes */}
          <Route path="/school/login" element={<SchoolLogin />} />
          <Route path="/teacher/login" element={<TeacherLogin />} />
          <Route path="/student/login" element={<StudentLogin />} />

          {/* Protected Portals (Layout to be updated per role later, using MainLayout temporarily) */}
          <Route path="/school" element={<SchoolDashboard />} />
          <Route path="/school/student/:id" element={<StudentProfile />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/teacher/class/:id" element={<ClassManager />} />
          <Route path="/student" element={<StudentDashboard />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
