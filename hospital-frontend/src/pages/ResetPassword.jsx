import { useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const ResetPassword = () => {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const navigate = useNavigate()
  const { token } = useParams()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.put(`http://localhost:3000/api/auth/reset-password/${token}`, {
        password,
        confirmPassword
      })
      toast.success(res.data.message)
      navigate('/login')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong')
    }
  }

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-700">🏥 Hospital MS</h1>
          <p className="text-gray-500 mt-2">Set new password</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-900 font-medium mb-2">New Password</label>
            <input type="password" placeholder="Enter new password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>
          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">Confirm Password</label>
            <input type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
            Reset Password
          </button>
        </form>
        <p className="text-center text-gray-500 mt-4">
          <span onClick={() => navigate('/login')} className="text-blue-600 cursor-pointer hover:underline">Back to Login</span>
        </p>
      </div>
    </div>
  )
}

export default ResetPassword