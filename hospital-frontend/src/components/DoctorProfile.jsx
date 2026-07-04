import { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardNavbar from './DashboardNavbar'
import { toast } from 'react-toastify'

const DoctorProfile = () => {
  const [profile, setProfile] = useState(null)
  const [doctor, setDoctor] = useState(null)
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [contact, setContact] = useState('')
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ oldPassword: '', newPassword: '', confirmNewPassword: '' })

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true)
      try {
        const res = await axios.get('http://localhost:3000/api/auth/me', { withCredentials: true })
        setProfile(res.data.data.user)
        setDoctor(res.data.data.doctor)
        setName(res.data.data.user.name)
        setEmail(res.data.data.user.email)
        setSpecialization(res.data.data.doctor?.specialization || '')
        setContact(res.data.data.doctor?.contact || '')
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
      await axios.put(`http://localhost:3000/api/doctor/update-doctor/${doctor._id}`, { specialization, contact }, { withCredentials: true })
      toast.success('Profile updated successfully')
      setProfile({ ...profile, name, email })
      setDoctor({ ...doctor, specialization, contact })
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
        <div className="bg-white rounded-2xl shadow p-8 mb-6">

          <div className="text-center mb-6">
            <div className="text-6xl mb-3">👨‍⚕️</div>
            <h1 className="text-2xl font-bold text-gray-800">{profile?.name}</h1>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Doctor</span>
          </div>

          <hr className="mb-6" />

          {!editing ? (
            <>
              <div className="mb-4"><p className="text-gray-500 text-sm">Name</p><p className="text-gray-800 font-medium">{profile?.name}</p></div>
              <div className="mb-4"><p className="text-gray-500 text-sm">Email</p><p className="text-gray-800 font-medium">{profile?.email}</p></div>
              <div className="mb-4"><p className="text-gray-500 text-sm">Hospital ID</p><p className="text-gray-800 font-medium">{doctor?.hospitalId}</p></div>
              <div className="mb-4"><p className="text-gray-500 text-sm">Specialization</p><p className="text-gray-800 font-medium">{doctor?.specialization}</p></div>
              <div className="mb-6"><p className="text-gray-500 text-sm">Contact</p><p className="text-gray-800 font-medium">{doctor?.contact}</p></div>
              <button onClick={() => setEditing(true)} className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-semibold transition">Edit Profile</button>
            </>
          ) : (
            <>
              <div className="mb-4">
                <label className="block text-gray-500 text-sm mb-1">Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500 text-gray-900" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-500 text-sm mb-1">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500 text-gray-900" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-500 text-sm mb-1">Specialization</label>
                <input value={specialization} onChange={(e) => setSpecialization(e.target.value)} type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500 text-gray-900" />
              </div>
              <div className="mb-6">
                <label className="block text-gray-500 text-sm mb-1">Contact</label>
                <input value={contact} onChange={(e) => setContact(e.target.value)} type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500 text-gray-900" />
              </div>
              <div className="flex gap-3">
                <button onClick={handleUpdate} className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-semibold transition">Save</button>
                <button onClick={() => setEditing(false)} className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 font-semibold transition">Cancel</button>
              </div>
            </>
          )}
        </div>

        {/* Password Change */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">🔒 Change Password</h3>
            <button onClick={() => setShowPasswordForm(!showPasswordForm)} className="text-green-600 hover:underline text-sm">
              {showPasswordForm ? 'Cancel' : 'Change Password'}
            </button>
          </div>
          {showPasswordForm && (
            <form onSubmit={handleUpdatePassword}>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Old Password</label>
                <input type="password" value={passwordForm.oldPassword} onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })} placeholder="Enter old password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-green-500" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">New Password</label>
                <input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} placeholder="Enter new password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-green-500" />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Confirm New Password</label>
                <input type="password" value={passwordForm.confirmNewPassword} onChange={(e) => setPasswordForm({ ...passwordForm, confirmNewPassword: e.target.value })} placeholder="Confirm new password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-green-500" />
              </div>
              <button type="submit" className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 font-semibold transition">Update Password</button>
            </form>
          )}
        </div>

      </div>
    </div>
  )
}

export default DoctorProfile