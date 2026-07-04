import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/useAuth'
import DashboardNavbar from '../components/DashboardNavbar'
import { toast } from 'react-toastify'

const PatientDashboard = () => {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [bills, setBills] = useState([])
  const [doctors, setDoctors] = useState([])
  const [myPatient, setMyPatient] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showBookModal, setShowBookModal] = useState(false)
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')

  const fetchAll = async () => {
    setLoading(true)
    try {
      const meRes = await axios.get('http://localhost:3000/api/auth/me', { withCredentials: true })
      const patientId = meRes.data.data.patient._id
      setMyPatient(meRes.data.data.patient)

      const [apptRes, billRes, docRes] = await Promise.all([
        axios.get('http://localhost:3000/api/appointment/get-all-appointments', { withCredentials: true }),
        axios.get('http://localhost:3000/api/bill/get-all-bills', { withCredentials: true }),
        axios.get('http://localhost:3000/api/doctor/get-all-doctors', { withCredentials: true }),
      ])

      // Sirf is patient ki appointments
      const myAppointments = apptRes.data.appointments.filter(a => a.patient?._id === patientId)
      const myBills = billRes.data.bills.filter(b => b.patient?._id === patientId)

      setAppointments(myAppointments)
      setBills(myBills)
      setDoctors(docRes.data.doctors)
    } catch {
      console.log('Error')
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchAll()// eslint-disable-line
  }, [])

  const handleBookAppointment = async () => {
    if (!selectedDoctor || !appointmentDate) {
      toast.error('Please select doctor and date')
      return
    }
    try {
      await axios.post('http://localhost:3000/api/appointment/create-appointment', {
        patient: myPatient._id,
        doctor: selectedDoctor,
        appointmentDate
      }, { withCredentials: true })
      toast.success('Appointment booked successfully')
      setShowBookModal(false)
      setSelectedDoctor('')
      setAppointmentDate('')
      fetchAll()
    } catch {
      toast.error('Failed to book appointment')
    }
  }

  const handleCancel = async (id) => {
    try {
      await axios.put(`http://localhost:3000/api/appointment/update-appointment/${id}`, { status: 'Cancelled' }, { withCredentials: true })
      toast.success('Appointment cancelled')
      fetchAll()
    } catch {
      toast.error('Failed to cancel appointment')
    }
  }

  const totalAppointments = appointments.length
  const completedAppointments = appointments.filter(a => a.status === 'Completed').length
  const pendingBills = bills.filter(b => b.status === 'Pending').length
  const totalDue = bills.filter(b => b.status === 'Pending').reduce((sum, b) => sum + b.amount, 0)

  if (loading) return <div className="min-h-screen bg-gray-100"><DashboardNavbar /><div className="flex items-center justify-center h-96"><p className="text-gray-500 text-xl">Loading...</p></div></div>

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />
      <div className="p-8">

        {/* Welcome */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Welcome, {user?.name}! 👋</h1>
            <p className="text-gray-500 mt-1">Patient Portal</p>
          </div>
          <button onClick={() => setShowBookModal(true)} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
            + Book Appointment
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-blue-500">
            <div className="text-4xl mb-2">📅</div>
            <p className="text-gray-500 text-sm">Total Appointments</p>
            <p className="text-4xl font-bold text-blue-600">{totalAppointments}</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-green-500">
            <div className="text-4xl mb-2">✅</div>
            <p className="text-gray-500 text-sm">Completed</p>
            <p className="text-4xl font-bold text-green-600">{completedAppointments}</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-yellow-500">
            <div className="text-4xl mb-2">💰</div>
            <p className="text-gray-500 text-sm">Pending Bills</p>
            <p className="text-4xl font-bold text-yellow-600">{pendingBills}</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-red-500">
            <div className="text-4xl mb-2">⏳</div>
            <p className="text-gray-500 text-sm">Total Due</p>
            <p className="text-2xl font-bold text-red-600">Rs. {totalDue}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Appointments */}
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-gray-800">📅 My Appointments</h2>
            </div>
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-4 text-left">Doctor</th>
                  <th className="p-4 text-left">Date</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr><td colSpan="4" className="p-8 text-center text-gray-500">No appointments found</td></tr>
                ) : (
                  appointments.map(a => (
                    <tr key={a._id} className="border-b hover:bg-gray-50 text-gray-900">
                      <td className="p-4">{a.doctor?.user?.name}</td>
                      <td className="p-4">{a.appointmentDate?.split('T')[0]}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-white text-xs ${a.status === 'Completed' ? 'bg-green-500' : a.status === 'Cancelled' ? 'bg-red-500' : 'bg-yellow-500'}`}>
                          {a.status}
                        </span>
                      </td>
                      <td className="p-4">
                        {a.status === 'Scheduled' && (
                          <button onClick={() => handleCancel(a._id)} className="text-red-500 hover:underline text-sm">Cancel</button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Bills */}
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-gray-800">💰 My Bills</h2>
            </div>
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-4 text-left">Bill ID</th>
                  <th className="p-4 text-left">Description</th>
                  <th className="p-4 text-left">Amount</th>
                  <th className="p-4 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {bills.length === 0 ? (
                  <tr><td colSpan="4" className="p-8 text-center text-gray-500">No bills found</td></tr>
                ) : (
                  bills.map(b => (
                    <tr key={b._id} className="border-b hover:bg-gray-50 text-gray-900">
                      <td className="p-4 text-blue-600 font-medium">{b.billId}</td>
                      <td className="p-4">{b.description}</td>
                      <td className="p-4">Rs. {b.amount}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-white text-xs ${b.status === 'Paid' ? 'bg-green-500' : b.status === 'Cancelled' ? 'bg-red-500' : 'bg-yellow-500'}`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* Book Appointment Modal */}
      {showBookModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
            <h2 className="text-2xl font-bold text-blue-700 mb-6">📅 Book Appointment</h2>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Select Doctor</label>
              <select value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500">
                <option value="">Choose a doctor</option>
                {doctors.map(d => (
                  <option key={d._id} value={d._id}>{d.user?.name} — {d.specialization}</option>
                ))}
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Appointment Date</label>
              <input type="date" value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
            </div>
            <div className="flex gap-3">
              <button onClick={handleBookAppointment} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
                Book
              </button>
              <button onClick={() => setShowBookModal(false)} className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 font-semibold transition">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default PatientDashboard