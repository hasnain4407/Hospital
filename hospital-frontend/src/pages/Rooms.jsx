import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import DashboardNavbar from '../components/DashboardNavbar'

const Rooms = () => {
  const [rooms, setRooms] = useState([])
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [form, setForm] = useState({
    availability: 'Available',
    patient_id: ''
  })

  const fetchRooms = async () => {
    setLoading(true)
    try {
      const res = await axios.get('http://localhost:3000/api/room/get-all-rooms', { withCredentials: true })
      setRooms(res.data.rooms)
    } catch {
      toast.error('Failed to fetch rooms')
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

  useEffect(() => {
    fetchRooms() //eslint-disable-line
    fetchPatients() 
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (selectedRoom) {
        await axios.put(`http://localhost:3000/api/room/update-room/${selectedRoom._id}`, form, { withCredentials: true })
        toast.success('Room updated successfully')
      } else {
        await axios.post('http://localhost:3000/api/room/create-room', form, { withCredentials: true })
        toast.success('Room created successfully')
      }
      setShowModal(false)
      setSelectedRoom(null)
      setForm({ availability: 'Available', patient_id: '' })
      fetchRooms()
    } catch {
      toast.error('Something went wrong')
    }
  }

  const handleEdit = (room) => {
    setSelectedRoom(room)
    setForm({
      availability: room.availability,
      patient_id: room.patient_id?._id || ''
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/room/delete-room/${id}`, { withCredentials: true })
      toast.success('Room deleted successfully')
      fetchRooms()
    } catch {
      toast.error('Failed to delete room')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />

      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Rooms</h1>
          <button
            onClick={() => { setShowModal(true); setSelectedRoom(null); setForm({ availability: 'Available', patient_id: '' }) }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            + Add Room
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-4 text-left">Room Number</th>
                  <th className="p-4 text-left">Availability</th>
                  <th className="p-4 text-left">Patient</th>
                  <th className="p-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room._id} className="border-b hover:bg-gray-50 text-gray-900">
                    <td className="p-4 font-medium text-blue-600">{room.room_number}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-white text-sm ${room.availability === 'Available' ? 'bg-green-500' : 'bg-red-500'}`}>
                        {room.availability}
                      </span>
                    </td>
                    <td className="p-4">{room.patient_id?.user?.name || '-'}</td>
                    <td className="p-4 flex gap-2">
                      <button onClick={() => handleEdit(room)} className="bg-yellow-400 text-white px-3 py-1 rounded-lg hover:bg-yellow-500 transition">Edit</button>
                      <button onClick={() => handleDelete(room._id)} className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition">Delete</button>
                    </td>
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
              {selectedRoom ? 'Edit Room' : 'Add Room'}
            </h2>
            <form onSubmit={handleSubmit}>
              {selectedRoom && (
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">Room Number</label>
                  <input value={selectedRoom.room_number} disabled className="w-full border border-gray-300 rounded-lg px-4 py-2 text-blue-700 font-bold bg-blue-50 cursor-not-allowed" />
                </div>
              )}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Availability</label>
                <select name="availability" value={form.availability} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500">
                  <option value="Available">Available</option>
                  <option value="Occupied">Occupied</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Patient (Optional)</label>
                <select name="patient_id" value={form.patient_id} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500">
                  <option value="">No Patient</option>
                  {patients.map((p) => (
                    <option key={p._id} value={p._id}>{p.user?.name} ({p.hospitalId})</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
                  {selectedRoom ? 'Update' : 'Add'}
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

export default Rooms