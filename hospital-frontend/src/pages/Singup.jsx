import { useState } from "react"
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const Signup = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [contact, setContact] = useState('')
  const [disease, setDisease] = useState('')
  const [address, setAddress] = useState('')
  const [role] = useState('patient')
  const navigate = useNavigate()

  const handleSignup = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:3000/api/auth/register', {
        name, email, password, role, age, gender, contact, disease, address
      })
      toast.success(res.data.message)
      navigate('/login')
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center py-8">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-700">🏥 Hospital MS</h1>
          <p className="text-gray-500 mt-2">Create your account</p>
        </div>

        <form onSubmit={handleSignup}>
          <div className="mb-4">
            <label className="block text-gray-900 font-medium mb-2">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium mb-2">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium mb-2">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium mb-2">Age</label>
            <input value={age} onChange={(e) => setAge(e.target.value)} type="number" placeholder="Enter your age"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium mb-2">Gender</label>
            <select value={gender} onChange={(e) => setGender(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white">
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium mb-2">Contact</label>
            <input value={contact} onChange={(e) => setContact(e.target.value)} type="text" placeholder="Enter your contact number"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium mb-2">Disease</label>
            <input value={disease} onChange={(e) => setDisease(e.target.value)} type="text" placeholder="Enter your disease (if any)"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">Address</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)} type="text" placeholder="Enter your address"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
            Sign Up
          </button>
        </form>

        <p className="text-center text-gray-500 mt-4">
          Already have an account?{' '}
          <span onClick={() => navigate('/login')} className="text-blue-600 cursor-pointer hover:underline">Login</span>
        </p>

      </div>
    </div>
  )
}

export default Signup