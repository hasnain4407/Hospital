import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth() // 👈 loading bhi lo

  if (loading) return null // 👈 Fetch complete hone tak kuch mat karo

  if (!user) return <Navigate to="/login" />

  return children
}

export default ProtectedRoute