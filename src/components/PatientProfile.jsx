import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../contexts/AuthContext'
import { patientsAPI, sessionsAPI, paymentsAPI } from '../services/api'

const PatientProfile = () => {
  const { id } = useParams()
  const { isAuthenticated, user } = useAuth()
  const [patient, setPatient] = useState(null)
  const [sessions, setSessions] = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isAuthenticated) {
      fetchPatientData()
    } else {
      setLoading(false)
    }
  }, [id, isAuthenticated])

  const fetchPatientData = async () => {
    try {
      console.log('Fetching data for patient ID:', id)
      
      const [patientRes, sessionsRes, paymentsRes] = await Promise.all([
        patientsAPI.getById(id),
        sessionsAPI.getByPatientId(id),
        paymentsAPI.getByPatientId(id)
      ])
      
      console.log('API Responses:', {
        patient: patientRes.data,
        sessions: sessionsRes.data,
        payments: paymentsRes.data
      })
      
      setPatient(patientRes.data)
      setSessions(Array.isArray(sessionsRes.data) ? sessionsRes.data : [])
      setPayments(Array.isArray(paymentsRes.data) ? paymentsRes.data : [])
    } catch (error) {
      console.error('Error fetching patient data:', error)
      if (error.response?.status === 401) {
        toast.error('Authentication required. Please login again.')
      } else {
        toast.error('Failed to fetch patient data')
      }
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Authentication Required</h1>
          <p className="text-gray-600 mb-4">Please login to view patient profiles.</p>
          <Link 
            to="/login" 
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 inline-flex items-center gap-2"
          >
            <i className="fas fa-sign-in-alt"></i>
            Login
          </Link>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading patient profile...</p>
        </div>
      </div>
    )
  }

  if (!loading && !patient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Patient Not Found</h1>
          <p className="text-gray-600 mb-4">The patient you're looking for doesn't exist or you don't have permission to view it.</p>
          <Link 
            to="/patients" 
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 inline-flex items-center gap-2"
          >
            <i className="fas fa-arrow-left"></i>
            Back to Patients
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-4">
              <Link 
                to="/patients" 
                className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <i className="fas fa-arrow-left text-lg"></i>
              </Link>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Patient Profile
                </h1>
                <p className="text-gray-600 mt-1">Patient ID: #{patient.id}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Patient Information Card */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-purple-100 p-6">
              <div className="text-center mb-6">
                <div className="h-20 w-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="fas fa-user text-white text-2xl"></i>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{patient.name}</h2>
                <p className="text-gray-600">{patient.email}</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-phone text-blue-600 w-5"></i>
                  <span className="text-gray-700">{patient.phone || 'Not provided'}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-calendar text-blue-600 w-5"></i>
                  <span className="text-gray-700">
                    {patient.date_of_birth ? formatDate(patient.date_of_birth) : 'Not provided'}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-venus-mars text-blue-600 w-5"></i>
                  <span className="text-gray-700 capitalize">{patient.gender || 'Not specified'}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-map-marker-alt text-blue-600 w-5"></i>
                  <span className="text-gray-700">{patient.address || 'Not provided'}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-calendar-plus text-blue-600 w-5"></i>
                  <span className="text-gray-700">Joined {formatDate(patient.created_at)}</span>
                </div>
              </div>

              {patient.notes && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Notes</h3>
                  <p className="text-gray-700 text-sm">{patient.notes}</p>
                </div>
              )}
            </div>
          </div>

          {/* Sessions and Payments */}
          <div className="lg:col-span-2 space-y-8">
            {/* Sessions History */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-purple-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <i className="fas fa-stethoscope text-blue-600"></i>
                  <span>Session History</span>
                </h3>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {sessions.length} sessions
                </span>
              </div>

              {sessions.length === 0 ? (
                <div className="text-center py-8">
                  <i className="fas fa-stethoscope text-gray-400 text-4xl mb-4"></i>
                  <p className="text-gray-600">No sessions found for this patient</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {sessions.map((session) => (
                    <div key={session.id} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <i className="fas fa-calendar-check text-white text-sm"></i>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              Session #{session.id}
                            </h4>
                            <p className="text-sm text-gray-600">{formatDate(session.session_date)}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">
                            {formatCurrency(session.total_fee || session.session_fee)}
                          </div>
                          <div className="text-sm text-gray-600">
                            Remaining: {formatCurrency(session.remaining_amount || 0)}
                          </div>
                        </div>
                      </div>

                      {session.notes && (
                        <p className="text-gray-700 text-sm mb-3">{session.notes}</p>
                      )}

                      {session.medicines && session.medicines.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-blue-200">
                          <h5 className="text-sm font-semibold text-gray-900 mb-2">Medicines:</h5>
                          <div className="space-y-1">
                            {session.medicines.map((medicine, index) => (
                              <div key={index} className="flex justify-between text-sm">
                                <span className="text-gray-700">
                                  {medicine.medicine_name} (Qty: {medicine.quantity})
                                </span>
                                <span className="text-gray-600">
                                  {formatCurrency(medicine.total_price)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Payment History */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-purple-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <i className="fas fa-credit-card text-green-600"></i>
                  <span>Payment History</span>
                </h3>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {payments.length} payments
                </span>
              </div>

              {payments.length === 0 ? (
                <div className="text-center py-8">
                  <i className="fas fa-credit-card text-gray-400 text-4xl mb-4"></i>
                  <p className="text-gray-600">No payments found for this patient</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {payments.map((payment) => (
                    <div key={payment.id} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                            <i className="fas fa-dollar-sign text-white text-sm"></i>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              Payment #{payment.id}
                            </h4>
                            <p className="text-sm text-gray-600">{formatDate(payment.payment_date)}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">
                            {formatCurrency(payment.amount)}
                          </div>
                          <div className="text-sm text-gray-600 capitalize">
                            {payment.payment_method}
                          </div>
                        </div>
                      </div>
                      {payment.notes && (
                        <p className="text-gray-700 text-sm mt-3">{payment.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PatientProfile
