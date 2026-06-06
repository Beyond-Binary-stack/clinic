import React, { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { toast } from 'react-toastify'

const Login = () => {
  const [formData, setFormData] = useState({
    username: 'admin',
    password: 'admin123'
  })
  const [loading, setLoading] = useState(false)
  const [loginSuccess, setLoginSuccess] = useState(false)
  const { user, login } = useAuth()

  // Handle redirect after successful login
  useEffect(() => {
    if (loginSuccess && user) {
      console.log('Login successful and user data available, redirecting...', user)
      // The redirect will be handled by the conditional render below
    }
  }, [loginSuccess, user])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      console.log('Attempting login with:', formData)
      const result = await login({
        username: formData.username,
        password: formData.password
      })
      
      console.log('Login result:', result)
    
    if (result.success) {
        toast.success('Login successful!')
        console.log('Login successful, user should be redirected')
        setLoginSuccess(true)
        
        // Force a small delay to ensure state updates
        setTimeout(() => {
          console.log('Redirecting after successful login...')
        }, 100)
      } else {
        toast.error(result.message || 'Invalid credentials')
      }
    } catch (error) {
      toast.error('Invalid credentials')
      console.error('Login error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Redirect if already logged in
  if (user) {
    console.log('User is authenticated, redirecting to dashboard:', user)
    return <Navigate to="/" replace />
  }
    
  // Debug info
  console.log('Login component - user:', user, 'loading:', loading)

  return (
    <div className="min-h-screen flex">

      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 flex-col items-center justify-center px-12 py-16 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-[-80px] left-[-80px] h-72 w-72 rounded-full bg-blue-700 opacity-30"></div>
        <div className="absolute bottom-[-60px] right-[-60px] h-56 w-56 rounded-full bg-blue-600 opacity-20"></div>

        <div className="relative z-10 text-center">
          <div className="mx-auto h-24 w-24 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mb-8 shadow-2xl">
            <i className="fas fa-tooth text-white text-4xl"></i>
          </div>
          <h1 className="text-4xl font-extrabold text-white mb-3 tracking-tight">
            Clinic Management
          </h1>
          <p className="text-blue-200 text-lg mb-12">
            Your all-in-one dental practice solution
          </p>

          <div className="space-y-5 text-left">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded-xl bg-blue-700 flex items-center justify-center flex-shrink-0">
                <i className="fas fa-users text-blue-200"></i>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Patient Management</p>
                <p className="text-blue-300 text-xs">Track records & history</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded-xl bg-blue-700 flex items-center justify-center flex-shrink-0">
                <i className="fas fa-calendar-plus text-blue-200"></i>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Appointments & Sessions</p>
                <p className="text-blue-300 text-xs">Organise your schedule</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded-xl bg-blue-700 flex items-center justify-center flex-shrink-0">
                <i className="fas fa-pills text-blue-200"></i>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Pharmacy & Payments</p>
                <p className="text-blue-300 text-xs">Billing & medicine stock</p>
              </div>
            </div>
          </div>
        </div>

        <p className="relative z-10 mt-16 text-blue-400 text-xs">
          © 2024 Universal Dental Clinic. All rights reserved.
        </p>
      </div>

      {/* Right login panel */}
      <div className="w-full lg:w-1/2 relative bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-100 flex items-center justify-center py-12 px-6 sm:px-12 overflow-hidden">

        {/* Medical background decorations */}
        {/* Soft blobs */}
        <div className="absolute top-10 right-10 h-48 w-48 rounded-full bg-blue-200 opacity-30 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-16 left-8 h-40 w-40 rounded-full bg-cyan-300 opacity-25 blur-2xl pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-indigo-200 opacity-20 blur-3xl pointer-events-none"></div>

        {/* Scattered medical icons */}
        <i className="fas fa-tooth absolute top-8 left-10 text-blue-300 text-3xl opacity-40 pointer-events-none rotate-12"></i>
        <i className="fas fa-heartbeat absolute top-16 right-16 text-indigo-300 text-2xl opacity-35 pointer-events-none -rotate-6"></i>
        <i className="fas fa-stethoscope absolute bottom-24 right-10 text-cyan-400 text-3xl opacity-30 pointer-events-none rotate-6"></i>
        <i className="fas fa-pills absolute bottom-12 left-14 text-blue-400 text-2xl opacity-35 pointer-events-none -rotate-12"></i>
        <i className="fas fa-notes-medical absolute top-1/3 right-8 text-indigo-200 text-4xl opacity-25 pointer-events-none rotate-3"></i>
        <i className="fas fa-user-md absolute top-2/3 left-6 text-blue-300 text-3xl opacity-30 pointer-events-none -rotate-6"></i>
        <i className="fas fa-tooth absolute bottom-1/3 right-1/4 text-cyan-300 text-xl opacity-20 pointer-events-none rotate-45"></i>
        <i className="fas fa-calendar-plus absolute top-1/4 left-1/3 text-blue-200 text-2xl opacity-25 pointer-events-none -rotate-12"></i>
        <i className="fas fa-cross absolute bottom-8 right-1/3 text-indigo-300 text-lg opacity-30 pointer-events-none"></i>
        <i className="fas fa-capsules absolute top-3/4 right-5 text-blue-200 text-xl opacity-25 pointer-events-none rotate-12"></i>

        <div className="w-full max-w-md relative z-10">

          {/* Mobile-only header */}
          <div className="lg:hidden text-center mb-8">
            <div className="mx-auto h-14 w-14 rounded-full bg-dental-600 flex items-center justify-center mb-4">
              <i className="fas fa-tooth text-white text-2xl"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Clinic Management</h2>
            <p className="text-gray-500 text-sm mt-1">Sign in to your account</p>
          </div>

          {/* Login card */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Welcome back</h3>
              <p className="text-gray-500 text-sm mt-1">Sign in to your account to continue</p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <i className="fas fa-user text-gray-400"></i>
                  </div>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    value={formData.username}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                    placeholder="Enter your username"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <i className="fas fa-lock text-gray-400"></i>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-dental-600 focus:ring-dental-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Remember me
                  </label>
                </div>
                <div className="text-sm">
                  <a href="#" className="font-medium text-dental-600 hover:text-dental-500 transition-colors">
                    Forgot password?
                  </a>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-dental-600 hover:bg-dental-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dental-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Signing in...
                  </>
                ) : (
                  <>
                    <i className="fas fa-sign-in-alt mr-2"></i>
                    Sign in
                  </>
                )}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center mb-3 font-medium uppercase tracking-wide">Demo Credentials</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="text-xs font-semibold text-blue-800 mb-1">Admin / Doctor</div>
                  <div className="text-xs text-blue-700">admin / admin123</div>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <div className="text-xs font-semibold text-green-800 mb-1">Pharmacy</div>
                  <div className="text-xs text-green-700">pharmacy / pharmacy123</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Login