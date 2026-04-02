import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import Layout from './components/Layout';
import PublicRoute from './components/PublicRoute';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import DoctorProfile from './pages/DoctorProfile';
import PatientDashboard from './pages/PatientDashboard';
import BookAppointment from './pages/BookAppointment';
import NotFound from './pages/NotFound';

function App() {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center dark:bg-slate-900 bg-gray-50 dark:text-white">Loading...</div>;

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Protected Routes inside Layout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={
              user?.role === 'Admin' ? <Navigate to="/admin" /> :
              user?.role === 'Doctor' ? <Navigate to="/doctor" /> :
              user?.role === 'Patient' ? <Navigate to="/patient" /> :
              <Navigate to="/login" />
            } />
            <Route path="/admin/*" element={user?.role === 'Admin' ? <AdminDashboard /> : <Navigate to="/" />} />
            <Route path="/doctor" element={user?.role === 'Doctor' ? <DoctorDashboard /> : <Navigate to="/" />} />
            <Route path="/doctor/profile" element={user?.role === 'Doctor' ? <DoctorProfile /> : <Navigate to="/" />} />
            <Route path="/patient" element={user?.role === 'Patient' ? <PatientDashboard /> : <Navigate to="/" />} />
            <Route path="/patient/book" element={user?.role === 'Patient' ? <BookAppointment /> : <Navigate to="/" />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
      <ToastContainer position="bottom-right" theme={"colored"} />
    </Router>
  );
}

export default App;
