import { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardNavbar from '../components/DashboardNavbar'
import { toast } from 'react-toastify'

const PatientProfile = () => {
  const [profile, setProfile] = useState(null)
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [contact, setContact] = useState('')
  const [address, setAddress] = useState('')
  const [disease, setDisease] = useState('')
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ oldPassword: '', newPassword: '', confirmNewPassword: '' })

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true)
      try {
        const res = await axios.get('http://localhost:3000/api/auth/me', { withCredentials: true })
        setProfile(res.data.data.user)
        setPatient(res.data.data.patient)
        setName(res.data.data.user.name)
        setEmail(res.data.data.user.email)
        setAge(res.data.data.patient?.age || '')
        setGender(res.data.data.patient?.gender || '')
        setContact(res.data.data.patient?.contact || '')
        setAddress(res.data.data.patient?.address || '')
        setDisease(res.data.data.patient?.disease || '')
      } catch {
        toast.error('Failed to fetch profile')
      }
      setLoading(false)
    }
    fetchProfile()
  }, [])

  const handleUpdate = async () => {
    try {
      await axios.put('http://localhost:3000/api/auth/update-profile', { name, email }, { withCredentials: true })
      await axios.put(`http://localhost:3000/api/patient/update-patient/${patient._id}`, { age, gender, contact, address, disease }, { withCredentials: true })
      toast.success('Profile updated successfully')
      setProfile({ ...profile, name, email })
      setPatient({ ...patient, age, gender, contact, address, disease })
      setEditing(false)
    } catch {
      toast.error('Failed to update profile')
    }
  }

  const handleUpdatePassword = async (e) => {
    e.preventDefault()
    try {
      await axios.put('http://localhost:3000/api/auth/update-password', passwordForm, { withCredentials: true })
      toast.success('Password updated successfully!')
      setPasswordForm({ oldPassword: '', newPassword: '', confirmNewPassword: '' })
      setShowPasswordForm(false)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update password')
    }
  }

  if (loading) return <div className="min-h-screen bg-gray-100"><DashboardNavbar /><div className="flex items-center justify-center h-96"><p className="text-gray-500 text-xl">Loading...</p></div></div>

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />
      <div className="p-8 max-w-lg mx-auto">

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow p-8 mb-6">
          <div className="text-center mb-6">
            <div className="text-6xl mb-3">👤</div>
            <h1 className="text-2xl font-bold text-gray-800">{profile?.name}</h1>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">Patient</span>
          </div>

          <hr className="mb-6" />

          {!editing ? (
            <>
              <div className="mb-4"><p className="text-gray-500 text-sm">Name</p><p className="text-gray-800 font-medium">{profile?.name}</p></div>
              <div className="mb-4"><p className="text-gray-500 text-sm">Email</p><p className="text-gray-800 font-medium">{profile?.email}</p></div>
              <div className="mb-4"><p className="text-gray-500 text-sm">Hospital ID</p><p className="text-gray-800 font-medium">{patient?.hospitalId}</p></div>
              <div className="mb-4"><p className="text-gray-500 text-sm">Age</p><p className="text-gray-800 font-medium">{patient?.age}</p></div>
              <div className="mb-4"><p className="text-gray-500 text-sm">Gender</p><p className="text-gray-800 font-medium">{patient?.gender}</p></div>
              <div className="mb-4"><p className="text-gray-500 text-sm">Contact</p><p className="text-gray-800 font-medium">{patient?.contact}</p></div>
              <div className="mb-4"><p className="text-gray-500 text-sm">Address</p><p className="text-gray-800 font-medium">{patient?.address || '—'}</p></div>
              <div className="mb-6"><p className="text-gray-500 text-sm">Disease</p><p className="text-gray-800 font-medium">{patient?.disease || '—'}</p></div>
              <button onClick={() => setEditing(true)} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">Edit Profile</button>
            </>
          ) : (
            <>
              <div className="mb-4">
                <label className="block text-gray-500 text-sm mb-1">Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-500 text-sm mb-1">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-500 text-sm mb-1">Age</label>
                <input value={age} onChange={(e) => setAge(e.target.value)} type="number" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-500 text-sm mb-1">Gender</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white">
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-500 text-sm mb-1">Contact</label>
                <input value={contact} onChange={(e) => setContact(e.target.value)} type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-500 text-sm mb-1">Address</label>
                <input value={address} onChange={(e) => setAddress(e.target.value)} type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900" />
              </div>
              <div className="mb-6">
                <label className="block text-gray-500 text-sm mb-1">Disease</label>
                <input value={disease} onChange={(e) => setDisease(e.target.value)} type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900" />
              </div>
              <div className="flex gap-3">
                <button onClick={handleUpdate} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">Save</button>
                <button onClick={() => setEditing(false)} className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 font-semibold transition">Cancel</button>
              </div>
            </>
          )}
        </div>

        {/* Password Change */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">🔒 Change Password</h3>
            <button onClick={() => setShowPasswordForm(!showPasswordForm)} className="text-blue-600 hover:underline text-sm">
              {showPasswordForm ? 'Cancel' : 'Change Password'}
            </button>
          </div>
          {showPasswordForm && (
            <form onSubmit={handleUpdatePassword}>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Old Password</label>
                <input type="password" value={passwordForm.oldPassword} onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })} placeholder="Enter old password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">New Password</label>
                <input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} placeholder="Enter new password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Confirm New Password</label>
                <input type="password" value={passwordForm.confirmNewPassword} onChange={(e) => setPasswordForm({ ...passwordForm, confirmNewPassword: e.target.value })} placeholder="Confirm new password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <button type="submit" className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 font-semibold transition">Update Password</button>
            </form>
          )}
        </div>

      </div>
    </div>
  )
}

export default PatientProfile