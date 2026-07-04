import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/useAuth'
import DashboardNavbar from '../components/DashboardNavbar'

const DoctorDashboard = () => {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState(null)

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true)
      try {
        // ✅ FIX: getMyAppointments use karo — sirf is doctor ki appointments aayengi
        const apptRes = await axios.get('http://localhost:3000/api/appointment/my-appointments', { withCredentials: true })
        setAppointments(apptRes.data.appointments)

        // Bills bhi fetch karo
        const billRes = await axios.get('http://localhost:3000/api/bill/get-all-bills', { withCredentials: true })
        setBills(billRes.data.bills)
      } catch {
        console.log('Error')
      }
      setLoading(false)
    }
    fetchAll()
  }, [])

  // Patient ki bill dhundo
  const getPatientBill = (patientId) => bills.find(b => b.patient?._id === patientId)

  if (loading) return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-500 text-xl">Loading...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />
      <div className="p-8">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome, Dr. {user?.name}! 👨‍⚕️</h1>
          <p className="text-gray-500 mt-1">Your Appointments Dashboard</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-blue-500">
            <div className="text-4xl mb-2">📅</div>
            <p className="text-gray-500 text-sm">Total Appointments</p>
            <p className="text-4xl font-bold text-blue-600">{appointments.length}</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-green-500">
            <div className="text-4xl mb-2">✅</div>
            <p className="text-gray-500 text-sm">Completed</p>
            <p className="text-4xl font-bold text-green-600">{appointments.filter(a => a.status === 'Completed').length}</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-yellow-500">
            <div className="text-4xl mb-2">⏳</div>
            <p className="text-gray-500 text-sm">Scheduled</p>
            <p className="text-4xl font-bold text-yellow-600">{appointments.filter(a => a.status === 'Scheduled').length}</p>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-800">📅 My Appointments</h2>
          </div>
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-4 text-left">Patient</th>
                <th className="p-4 text-left">Disease</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Bill</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Detail</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">No appointments found</td>
                </tr>
              ) : (
                appointments.map(a => {
                  const bill = getPatientBill(a.patient?._id)
                  return (
                    <tr key={a._id} className="border-b hover:bg-gray-50 text-gray-900">
                      {/* ✅ FIX: a.patient.user.name */}
                      <td className="p-4">{a.patient?.user?.name}</td>
                      <td className="p-4">{a.patient?.disease || '—'}</td>
                      {/* ✅ FIX: a.appointmentDate */}
                      <td className="p-4">{a.appointmentDate?.split('T')[0]}</td>
                      <td className="p-4">
                        {bill ? (
                          <span className={`px-2 py-1 rounded-full text-white text-xs ${bill.status === 'Paid' ? 'bg-green-500' : bill.status === 'Cancelled' ? 'bg-red-500' : 'bg-yellow-500'}`}>
                            {bill.status} — Rs.{bill.amount}
                          </span>
                        ) : '—'}
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-white text-sm ${a.status === 'Completed' ? 'bg-green-500' : a.status === 'Cancelled' ? 'bg-red-500' : 'bg-yellow-500'}`}>
                          {a.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <button onClick={() => setSelectedPatient(a.patient)} className="text-blue-600 hover:underline text-sm">
                          View
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* Patient Detail Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
            <h2 className="text-2xl font-bold text-blue-700 mb-6">👤 Patient Info</h2>
            <div className="mb-3"><p className="text-gray-500 text-sm">Name</p><p className="text-gray-800 font-medium">{selectedPatient?.user?.name}</p></div>
            <div className="mb-3"><p className="text-gray-500 text-sm">Email</p><p className="text-gray-800 font-medium">{selectedPatient?.user?.email}</p></div>
            <div className="mb-3"><p className="text-gray-500 text-sm">Age</p><p className="text-gray-800 font-medium">{selectedPatient?.age}</p></div>
            <div className="mb-3"><p className="text-gray-500 text-sm">Gender</p><p className="text-gray-800 font-medium">{selectedPatient?.gender}</p></div>
            <div className="mb-3"><p className="text-gray-500 text-sm">Contact</p><p className="text-gray-800 font-medium">{selectedPatient?.contact}</p></div>
            <div className="mb-3"><p className="text-gray-500 text-sm">Disease</p><p className="text-gray-800 font-medium">{selectedPatient?.disease || '—'}</p></div>
            <div className="mb-6"><p className="text-gray-500 text-sm">Address</p><p className="text-gray-800 font-medium">{selectedPatient?.address || '—'}</p></div>
            <button onClick={() => setSelectedPatient(null)} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">Close</button>
          </div>
        </div>
      )}

    </div>
  )
}

export default DoctorDashboard