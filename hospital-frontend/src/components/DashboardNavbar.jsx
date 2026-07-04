import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useAuth } from '../context/useAuth'

const DashboardNavbar = () => {
  const navigate = useNavigate()
  const { user, setUser } = useAuth()

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:3000/api/auth/logout', {}, {
        withCredentials: true
      })
      setUser(null)
      toast.success('Logged out successfully')
      navigate('/')
    } catch {
      toast.error('Logout failed')
    }
  }

  return (
    <nav className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-lg">
      
      <h1 className="text-2xl font-bold cursor-pointer" onClick={() => navigate(user?.role === 'doctor' ? '/doctor-dashboard' : '/dashboard')}>
        🏥 HospitalMS
      </h1>

      <div className="flex gap-6 font-medium">
        {user?.role === 'admin' && (
          <>
            <span onClick={() => navigate('/dashboard')} className="cursor-pointer hover:text-blue-200">Dashboard</span>
            <span onClick={() => navigate('/patients')} className="cursor-pointer hover:text-blue-200">Patients</span>
            <span onClick={() => navigate('/doctors')} className="cursor-pointer hover:text-blue-200">Doctors</span>
            <span onClick={() => navigate('/appointments')} className="cursor-pointer hover:text-blue-200">Appointments</span>
            <span onClick={() => navigate('/rooms')} className="cursor-pointer hover:text-blue-200">Rooms</span>
            <span onClick={() => navigate('/bills')} className="cursor-pointer hover:text-blue-200">Bills</span>
<span onClick={() => navigate('/admin-profile')} className="cursor-pointer hover:text-blue-200">👤 Profile</span>
<span onClick={() => navigate('/accounting')} className="cursor-pointer hover:text-blue-200">📊 Accounting</span>
 </>
        )}
        {user?.role === 'doctor' && (
          <>
            <span onClick={() => navigate('/doctor-dashboard')} className="cursor-pointer hover:text-blue-200">My Dashboard</span>
            <span onClick={() => navigate('/appointments')} className="cursor-pointer hover:text-blue-200">Appointments</span>
<span onClick={() => navigate('/doctor-profile')} className="cursor-pointer hover:text-blue-200">👤 Profile</span> </>
        )}
        {user?.role === 'patient' && (
          <>
            <span onClick={() => navigate('/patient-dashboard')} className="cursor-pointer hover:text-blue-200">My Dashboard</span>
            <span onClick={() => navigate('/patient-profile')} className="cursor-pointer hover:text-blue-200">👤 Profile</span>
          </>
        )}
      </div>

      <button onClick={handleLogout} className="bg-red-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-600 transition">
        Logout
      </button>

    </nav>
  )
}

export default DashboardNavbar