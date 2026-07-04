import React from 'react'
import './index.css';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import Rooms from './pages/Rooms';
import Bills from './pages/Bills';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Appointments from './pages/Appointments';
import Login from './pages/Login';
import Home from './pages/Home';
import Signup from './pages/Singup';
import ProtectedRoute from './components/ProtectedRoute';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminProfile from './components/AdminProfile';  
import DoctorProfile from './components/DoctorProfile';
import PatientDashboard from './pages/PatientDashboard';    
import PatientProfile from './components/PatientProfile';
import ForgotPassword from './pages/ForgetPassword';  
import ResetPassword from './pages/ResetPassword';  
import NotFound from './pages/NotFound';
import Accounting from './components/Accounting';

const App = () => {
  return (
    <> 
    <Routes>
      <Route path='/' element={<Home/>}/>
<Route path='/login' element={<Login/>} />
 <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
<Route path="/patients" element={<ProtectedRoute><Patients /></ProtectedRoute>} />
<Route path="/doctors" element={<ProtectedRoute><Doctors /></ProtectedRoute>} />
<Route path="/appointments" element={<ProtectedRoute><Appointments /></ProtectedRoute>} />
<Route path="/rooms" element={<ProtectedRoute><Rooms /></ProtectedRoute>} />
<Route path="/bills" element={<ProtectedRoute><Bills /></ProtectedRoute>} />
<Route path="/doctor-dashboard" element={<ProtectedRoute><DoctorDashboard /></ProtectedRoute>} />
<Route path="/admin-profile" element={<ProtectedRoute><AdminProfile /></ProtectedRoute>} />
<Route path="/doctor-profile" element={<ProtectedRoute><DoctorProfile /></ProtectedRoute>} />
<Route path='/patient-dashboard' element={<ProtectedRoute><PatientDashboard /></ProtectedRoute>} />
<Route path='/profile' element={<ProtectedRoute><PatientProfile /></ProtectedRoute>} /> 
<Route path='/forgot-password' element={<ForgotPassword />} />  
<Route path='/reset-password/:token' element={<ResetPassword />} />
<Route path='/accounting' element={<ProtectedRoute><Accounting /></ProtectedRoute>} />
<Route path='/patient-profile' element={<ProtectedRoute><PatientProfile /></ProtectedRoute>} />

<Route path='*' element={<NotFound />} /> 
<Route path='signup' element ={<Signup/>}/>                    


    </Routes>
    <ToastContainer/>
  </>
  )
}

export default App