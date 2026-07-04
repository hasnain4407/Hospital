import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import DashboardNavbar from '../components/DashboardNavbar'

const Patients = () => {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({
    age: '', gender: '', contact: '', address: '', disease: ''
  })

  const fetchPatients = async () => {
    setLoading(true)
    try {
      const res = await axios.get('http://localhost:3000/api/patient/get-all-patients', { withCredentials: true })
      setPatients(res.data.patients)
    } catch {
      toast.error('Failed to fetch patients')
    }
    setLoading(false)
  }

  useEffect(() => { fetchPatients() }, []) //eslint-disable-line

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (selectedPatient) {
        await axios.put(`http://localhost:3000/api/patient/update-patient/${selectedPatient._id}`, form, { withCredentials: true })
        toast.success('Patient updated successfully')
      } else {
        await axios.post('http://localhost:3000/api/patient/create-patient', form, { withCredentials: true })
        toast.success('Patient created successfully')
      }
      setShowModal(false)
      setSelectedPatient(null)
      setForm({ age: '', gender: '', contact: '', address: '', disease: '' })
      fetchPatients()
    } catch {
      toast.error('Something went wrong')
    }
  }

  const handleEdit = (patient) => {
    setSelectedPatient(patient)
    setForm({ age: patient.age, gender: patient.gender, contact: patient.contact, address: patient.address, disease: patient.disease })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/patient/delete-patient/${id}`, { withCredentials: true })
      toast.success('Patient deleted successfully')
      fetchPatients()
    } catch {
      toast.error('Failed to delete patient')
    }
  }

  // ✅ Search filter — name ya hospitalId se
  const filteredPatients = patients.filter(p =>
    p.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.hospitalId?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Patients</h1>
          <button onClick={() => { setShowModal(true); setSelectedPatient(null); setForm({ age: '', gender: '', contact: '', address: '', disease: '' }) }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            + Add Patient
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search by name or Hospital ID (e.g. P-001)"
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
                  <th className="p-4 text-left">Age</th>
                  <th className="p-4 text-left">Gender</th>
                  <th className="p-4 text-left">Contact</th>
                  <th className="p-4 text-left">Disease</th>
                  <th className="p-4 text-left">Address</th>
                  <th className="p-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length === 0 ? (
                  <tr><td colSpan="8" className="p-8 text-center text-gray-500">No patients found</td></tr>
                ) : (
                  filteredPatients.map((patient) => (
                    <tr key={patient._id} className="border-b hover:bg-gray-50 text-gray-900">
                      <td className="p-4 font-medium text-blue-600">{patient.hospitalId}</td>
                      <td className="p-4">{patient.user?.name}</td>
                      <td className="p-4">{patient.age}</td>
                      <td className="p-4">{patient.gender}</td>
                      <td className="p-4">{patient.contact}</td>
                      <td className="p-4">{patient.disease}</td>
                      <td className="p-4">{patient.address || '—'}</td>
                      <td className="p-4 flex gap-2">
                        <button onClick={() => handleEdit(patient)} className="bg-yellow-400 text-white px-3 py-1 rounded-lg hover:bg-yellow-500 transition">Edit</button>
                        <button onClick={() => handleDelete(patient._id)} className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition">Delete</button>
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
            <h2 className="text-2xl font-bold text-blue-700 mb-6">{selectedPatient ? 'Edit Patient' : 'Add Patient'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Age</label>
                <input name="age" value={form.age} onChange={handleChange} type="number" placeholder="Enter age" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Gender</label>
                <select name="gender" value={form.gender} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500">
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Contact</label>
                <input name="contact" value={form.contact} onChange={handleChange} type="text" placeholder="Enter contact" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Address</label>
                <input name="address" value={form.address} onChange={handleChange} type="text" placeholder="Enter address" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Disease</label>
                <input name="disease" value={form.disease} onChange={handleChange} type="text" placeholder="Enter disease" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">{selectedPatient ? 'Update' : 'Add'}</button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 font-semibold transition">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Patients