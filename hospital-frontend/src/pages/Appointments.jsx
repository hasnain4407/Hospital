import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import DashboardNavbar from '../components/DashboardNavbar'
import { useAuth } from '../context/useAuth'

const Appointments = () => {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [form, setForm] = useState({
    patient: '',
    doctor: '',
    appointmentDate: '',
    status: 'Scheduled'
  })

  const fetchAppointments = async () => {
    setLoading(true)
    try {
      const url = user?.role === 'doctor'
        ? 'http://localhost:3000/api/appointment/my-appointments'
        : 'http://localhost:3000/api/appointment/get-all-appointments'
      const res = await axios.get(url, { withCredentials: true })
      setAppointments(res.data.appointments)
    } catch {
      toast.error('Failed to fetch appointments')
    }
    setLoading(false)
  }

  const fetchPatients = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/patient/get-all-patients', { withCredentials: true })
      setPatients(res.data.patients)
    } catch {
      toast.error('Failed to fetch patients')
    }
  }

  const fetchDoctors = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/doctor/get-all-doctors', { withCredentials: true })
      setDoctors(res.data.doctors)
    } catch {
      toast.error('Failed to fetch doctors')
    }
  }

  useEffect(() => {
    fetchAppointments() //eslint-disable-line
    fetchPatients() 
    fetchDoctors() 
  }, []) //eslint-disable-line

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (selectedAppointment) {
        await axios.put(`http://localhost:3000/api/appointment/update-appointment/${selectedAppointment._id}`, form, { withCredentials: true })
        toast.success('Appointment updated successfully')
      } else {
        await axios.post('http://localhost:3000/api/appointment/create-appointment', form, { withCredentials: true })
        toast.success('Appointment created & Bill generated!')
      }
      setShowModal(false)
      setSelectedAppointment(null)
      setForm({ patient: '', doctor: '', appointmentDate: '', status: 'Scheduled' })
      fetchAppointments()
    } catch {
      toast.error('Something went wrong')
    }
  }

  const handleEdit = (appointment) => {
    if (appointment.status === 'Completed') {
      toast.error('Completed appointment cannot be edited!')
      return
    }
    setSelectedAppointment(appointment)
    setForm({
      patient: appointment.patient?._id,
      doctor: appointment.doctor?._id,
      appointmentDate: appointment.appointmentDate?.split('T')[0],
      status: appointment.status
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/appointment/delete-appointment/${id}`, { withCredentials: true })
      toast.success('Appointment deleted successfully')
      fetchAppointments()
    } catch {
      toast.error('Failed to delete appointment')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Appointments</h1>
          {user?.role === 'admin' && (
            <button
              onClick={() => { setShowModal(true); setSelectedAppointment(null); setForm({ patient: '', doctor: '', appointmentDate: '', status: 'Scheduled' }) }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              + Add Appointment
            </button>
          )}
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-4 text-left">Appointment ID</th>
                  <th className="p-4 text-left">Patient</th>
                  <th className="p-4 text-left">Doctor</th>
                  <th className="p-4 text-left">Date</th>
                  <th className="p-4 text-left">Status</th>
                  {user?.role === 'admin' && <th className="p-4 text-left">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment._id} className="border-b hover:bg-gray-50 text-gray-900">
                    <td className="p-4 font-medium text-blue-600">{appointment.appointmentId}</td>
                    <td className="p-4">{appointment.patient?.user?.name}</td>
                    <td className="p-4">{appointment.doctor?.user?.name}</td>
                    <td className="p-4">{appointment.appointmentDate?.split('T')[0]}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-white text-sm ${
                        appointment.status === 'Completed' ? 'bg-green-500' :
                        appointment.status === 'Cancelled' ? 'bg-red-500' : 'bg-yellow-500'
                      }`}>{appointment.status}</span>
                    </td>
                    {user?.role === 'admin' && (
                      <td className="p-4 flex gap-2">
                        <button onClick={() => handleEdit(appointment)} className="bg-yellow-400 text-white px-3 py-1 rounded-lg hover:bg-yellow-500 transition">Edit</button>
                        <button onClick={() => handleDelete(appointment._id)} className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition">Delete</button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
            <h2 className="text-2xl font-bold text-blue-700 mb-6">
              {selectedAppointment ? 'Edit Appointment' : 'Add Appointment'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Patient</label>
                <select name="patient" value={form.patient} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500">
                  <option value="">Select Patient</option>
                  {patients.map((p) => (
                    <option key={p._id} value={p._id}>{p.user?.name} ({p.hospitalId})</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Doctor</label>
                <select name="doctor" value={form.doctor} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500">
                  <option value="">Select Doctor</option>
                  {doctors.map((d) => (
                    <option key={d._id} value={d._id}>{d.user?.name} - {d.specialization}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Date</label>
                <input name="appointmentDate" value={form.appointmentDate} onChange={handleChange} type="date" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Status</label>
                <select name="status" value={form.status} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500">
                  <option value="Scheduled">Scheduled</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
                  {selectedAppointment ? 'Update' : 'Add'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 font-semibold transition">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default Appointments