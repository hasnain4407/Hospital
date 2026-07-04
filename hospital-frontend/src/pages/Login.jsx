import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../context/useAuth'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { setUser } = useAuth()

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:3000/api/auth/login', { email, password }, { withCredentials: true })
      setUser(res.data.user)
      toast.success(res.data.message)
      const role = res.data.user.role
      if (role === 'admin') navigate('/dashboard')
      else if (role === 'doctor') navigate('/doctor-dashboard')
      else navigate('/patient-dashboard')
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-700">🏥 Hospital MS</h1>
          <p className="text-gray-500 mt-2">Login to your account</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-gray-900 font-medium mb-2">Email</label>
            <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>
          <div className="mb-2">
            <label className="block text-gray-900 font-medium mb-2">Password</label>
            <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>

          {/* Forgot Password */}
          <div className="text-right mb-6">
            <span onClick={() => navigate('/forgot-password')} className="text-blue-600 text-sm cursor-pointer hover:underline">
              Forgot Password?
            </span>
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
            Login
          </button>
        </form>
        <p className="text-center text-gray-500 mt-4">
          Don't have an account?{' '}
          <span onClick={() => navigate('/signup')} className="text-blue-600 cursor-pointer hover:underline">Sign Up</span>
        </p>
      </div>
    </div>
  )
}

export default Login