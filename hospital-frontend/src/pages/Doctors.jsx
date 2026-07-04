import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import DashboardNavbar from '../components/DashboardNavbar'

const Doctors = () => {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [selectedDoctor, setSelectedDoctor] = useState()
    const [search, setSearch] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    specialization: '',
    contact: ''
  })

  const fetchDoctors = async () => {
    setLoading(true)
    try {
      const res = await axios.get('http://localhost:3000/api/doctor/get-all-doctors', { withCredentials: true })
      setDoctors(res.data.doctors)
    } catch {
      toast.error('Failed to fetch Doctors')
    }
    setLoading(false)
  }
  const filteredDoctors = doctors.filter(d =>
  d.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
  d.hospitalId?.toLowerCase().includes(search.toLowerCase()) ||
  d.specialization?.toLowerCase().includes(search.toLowerCase())
)
  useEffect(() => {
    fetchDoctors() //eslint-disable-line
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (selectedDoctor) {
        // Update — sirf specialization aur contact update hoga
        await axios.put(`http://localhost:3000/api/doctor/update-doctor/${selectedDoctor._id}`, {
          specialization: form.specialization,
          contact: form.contact
        }, { withCredentials: true })
        toast.success('Doctor updated successfully')
      } else {
        // Create — register API se doctor add karo
        await axios.post('http://localhost:3000/api/auth/register', {
          ...form,
          role: 'doctor'
        }, { withCredentials: true })
        toast.success('Doctor added successfully')
      }
      setShowModal(false)
      setSelectedDoctor(null)
      setForm({ name: '', email: '', password: '', specialization: '', contact: '' })
      fetchDoctors()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong')
    }
  }

  const handleEdit = (doctor) => {
    setSelectedDoctor(doctor)
    setForm({
      name: doctor.user?.name || '',
      email: doctor.user?.email || '',
      password: '',
      specialization: doctor.specialization,
      contact: doctor.contact,
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/doctor/delete-doctor/${id}`, { withCredentials: true })
      toast.success('Doctor deleted successfully')
      fetchDoctors()
    } catch {
      toast.error('Failed to delete Doctor')
    }
  }
  
  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />

      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Doctors</h1>
          <button
            onClick={() => { setShowModal(true); setSelectedDoctor(null); setForm({ name: '', email: '', password: '', specialization: '', contact: '' }) }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            + Add Doctor
          </button>
        </div>
        <div className="mb-4">
  <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search by name, Hospital ID or specialization (e.g. D-001)"
    className="w-full md:w-1/3 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
</div>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-4 text-left">Hospital ID</th>
                  <th className="p-4 text-left">Name</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Specialization</th>
                  <th className="p-4 text-left">Contact</th>
                  <th className="p-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
  {filteredDoctors.length === 0 ? (
    <tr><td colSpan="6" className="p-8 text-center text-gray-500">No doctors found</td></tr>
  ) : (
    filteredDoctors.map((doctor) => (
      <tr key={doctor._id} className="border-b hover:bg-gray-50 text-gray-900">
        <td className="p-4 font-medium text-blue-600">{doctor.hospitalId}</td>
        <td className="p-4">{doctor.user?.name}</td>
        <td className="p-4">{doctor.user?.email}</td>
        <td className="p-4">{doctor.specialization}</td>
        <td className="p-4">{doctor.contact}</td>
        <td className="p-4 flex gap-2">
          <button onClick={() => handleEdit(doctor)} className="bg-yellow-400 text-white px-3 py-1 rounded-lg hover:bg-yellow-500 transition">Edit</button>
          <button onClick={() => handleDelete(doctor._id)} className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition">Delete</button>
        </td>
      </tr>
    ))
  )}
</tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold text-blue-700 mb-6">
              {selectedDoctor ? 'Edit Doctor' : 'Add Doctor'}
            </h2>
            <form onSubmit={handleSubmit}>

              {!selectedDoctor && (
                <>
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Name</label>
                    <input name="name" value={form.name} onChange={handleChange} type="text" placeholder="Enter name" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Email</label>
                    <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Enter email" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Password</label>
                    <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Enter password" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
                  </div>
                </>
              )}

              {selectedDoctor && (
                <>
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Name</label>
                    <input value={form.name} disabled className="w-full border border-gray-200 rounded-lg px-4 py-2 text-gray-500 bg-gray-50 cursor-not-allowed" />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Email</label>
                    <input value={form.email} disabled className="w-full border border-gray-200 rounded-lg px-4 py-2 text-gray-500 bg-gray-50 cursor-not-allowed" />
                  </div>
                </>
              )}

              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Specialization</label>
                <input name="specialization" value={form.specialization} onChange={handleChange} type="text" placeholder="Enter specialization" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Contact</label>
                <input name="contact" value={form.contact} onChange={handleChange} type="text" placeholder="Enter contact" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>

              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
                  {selectedDoctor ? 'Update' : 'Add Doctor'}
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

export default Doctors