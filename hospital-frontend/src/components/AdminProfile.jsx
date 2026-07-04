import { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import DashboardNavbar from '../components/DashboardNavbar'
import { useAuth } from '../context/useAuth'

const AdminProfile = () => {
  const { user, setUser } = useAuth()
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [nameForm, setNameForm] = useState({ name: user?.name || '' })
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmNewPassword: ''
  })

  const handleUpdateName = async (e) => {
    e.preventDefault()
    try {
       await axios.put('http://localhost:3000/api/auth/update-profile',
        { name: nameForm.name },
        { withCredentials: true }
      )
      setUser({ ...user, name: nameForm.name })
      toast.success('Profile updated successfully!')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile')
    }
  }

  const handleUpdatePassword = async (e) => {
    e.preventDefault()
    try {
      await axios.put('http://localhost:3000/api/auth/update-password',
        passwordForm,
        { withCredentials: true }
      )
      toast.success('Password updated successfully!')
      setPasswordForm({ oldPassword: '', newPassword: '', confirmNewPassword: '' })
      setShowPasswordForm(false)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update password')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />

      <div className="p-8 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Profile</h1>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="bg-blue-600 text-white rounded-full w-20 h-20 flex items-center justify-center text-3xl font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
              <p className="text-gray-500">{user?.email}</p>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mt-1 inline-block">
                {user?.role?.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Update Name */}
          <form onSubmit={handleUpdateName}>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Name</label>
              <input
                type="text"
                value={nameForm.name}
                onChange={(e) => setNameForm({ name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                value={user?.email}
                disabled
                className="w-full border border-gray-200 rounded-lg px-4 py-2 text-gray-500 bg-gray-50 cursor-not-allowed"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold transition"
            >
              Update Profile
            </button>
          </form>
        </div>

        {/* Change Password */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">🔒 Change Password</h3>
            <button
              onClick={() => setShowPasswordForm(!showPasswordForm)}
              className="text-blue-600 hover:underline text-sm"
            >
              {showPasswordForm ? 'Cancel' : 'Change Password'}
            </button>
          </div>

          {showPasswordForm && (
            <form onSubmit={handleUpdatePassword}>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Old Password</label>
                <input
                  type="password"
                  value={passwordForm.oldPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                  placeholder="Enter old password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">New Password</label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  placeholder="Enter new password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirmNewPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmNewPassword: e.target.value })}
                  placeholder="Confirm new password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 font-semibold transition"
              >
                Update Password
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  )
}

export default AdminProfile