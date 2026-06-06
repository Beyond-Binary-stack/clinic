import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { paymentsAPI, patientsAPI, sessionsAPI } from '../services/api'

const PaymentManagement = () => {
  const [payments, setPayments] = useState([])
  const [patients, setPatients] = useState([])
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingPayment, setEditingPayment] = useState(null)
  const [dateFilter, setDateFilter] = useState('')
  const [formData, setFormData] = useState({
    session_id: '',
    amount: 0,
    payment_method: 'Cash',
    notes: ''
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [paymentsRes, patientsRes, sessionsRes] = await Promise.all([
        paymentsAPI.getAll(),
        patientsAPI.getAll(),
        sessionsAPI.getAll()
      ])
      
      setPayments(paymentsRes.data || [])
      setPatients(patientsRes.data || [])
      setSessions(sessionsRes.data || [])
    } catch (error) {
      toast.error('Failed to fetch data')
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => {
      const newData = {
        ...prev,
        [name]: value
      }
      
      // Auto-update amount when session is selected
      if (name === 'session_id' && value) {
        const selectedSession = Array.isArray(unpaidSessions) ? unpaidSessions.find(s => s.id == value) : null;
        if (selectedSession) {
          newData.amount = parseFloat(selectedSession.remaining_amount) || 0;
        }
      }
      
      return newData;
    })
  }

  const resetForm = () => {
    setFormData({
      session_id: '',
      amount: 0,
      payment_method: 'Cash',
      notes: ''
    })
  }

  const openModal = (session = null) => {
    setShowModal(true)
    setEditingPayment(null)
    if (session) {
      setFormData({
        session_id: session.id,
        amount: parseFloat(session.remaining_amount) || 0,
        payment_method: 'Cash',
        notes: ''
      })
    } else {
      resetForm()
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingPayment(null)
    resetForm()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const paymentData = {
        session_id: parseInt(formData.session_id),
        amount: Math.round(parseFloat(formData.amount) * 100) / 100, // Fix floating point precision
        payment_method: formData.payment_method,
        notes: formData.notes
      }

      await paymentsAPI.create(paymentData)
      toast.success('Payment processed successfully')
      
      closeModal()
      fetchData()
    } catch (error) {
      console.error('Error processing payment:', error)
      console.error('Error response:', error.response?.data)
      const errorMessage = error.response?.data?.message || error.message || 'Failed to process payment'
      toast.error(errorMessage)
    }
  }

  const filterPaymentsByDate = (payments) => {
    if (!dateFilter) return payments
    return payments.filter(payment => {
      const paymentDate = payment.payment_date
      return paymentDate && paymentDate.split('T')[0] === dateFilter
    })
  }

  const clearDateFilter = () => {
    setDateFilter('')
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString()
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0)
  }

  const getPatientName = (patientId) => {
    const patient = patients.find(p => p.id === patientId)
    return patient ? patient.name : 'Unknown Patient'
  }

  const getPaymentMethodColor = (method) => {
    switch (method) {
      case 'CASH':
        return 'text-green-600 bg-green-100'
      case 'ZAAD':
        return 'text-blue-600 bg-blue-100'
      case 'Edahbm':
        return 'text-purple-600 bg-purple-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dental-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading payments...</p>
        </div>
      </div>
    )
  }

  const filteredPayments = Array.isArray(payments) ? filterPaymentsByDate(payments) : []
  const unpaidSessions = Array.isArray(sessions) ? sessions.filter(s => s.status !== 'Paid') : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:py-6 gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-3">
                <div className="h-10 w-10 sm:h-12 sm:w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <i className="fas fa-credit-card text-white text-sm sm:text-lg"></i>
                </div>
                <span className="hidden sm:inline">Payment Management</span>
                <span className="sm:hidden">Payments</span>
              </h1>
            </div>
            <button 
              onClick={() => openModal()}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-2 sm:gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-sm sm:text-base w-full sm:w-auto"
            >
              <i className="fas fa-plus"></i>
              <span className="hidden sm:inline">Add Payment</span>
              <span className="sm:hidden">Add Payment</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Unpaid Sessions Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="px-4 sm:px-6 py-3 sm:py-5 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-red-50">
            <h2 className="text-base sm:text-xl font-bold text-gray-800 flex items-center gap-2">
              <div className="p-1.5 sm:p-2 bg-orange-600 rounded-lg">
                <i className="fas fa-exclamation-triangle text-white text-xs sm:text-sm"></i>
              </div>
              <span>Unpaid Sessions</span>
              <span className="text-gray-400 font-normal text-sm">({unpaidSessions.length})</span>
            </h2>
          </div>

          {unpaidSessions.length === 0 ? (
            <div className="text-center py-10 px-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <i className="fas fa-check-circle text-2xl text-green-500"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">All sessions are paid!</h3>
              <p className="text-gray-500 max-w-md mx-auto text-sm">Great job! All patient sessions have been fully paid.</p>
            </div>
          ) : (
            <>
              {/* Mobile: card list */}
              <div className="md:hidden divide-y divide-gray-100">
                {unpaidSessions.map((session) => (
                  <div key={session.id} className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <i className="fas fa-user text-blue-600" style={{fontSize:'9px'}}></i>
                        </div>
                        <span className="text-sm font-semibold text-gray-900 truncate">{getPatientName(session.patient_id)}</span>
                      </div>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 ${
                        session.status === 'Unpaid' ? 'bg-red-100 text-red-800' :
                        session.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>{session.status === 'Partial' ? 'Remaining' : session.status}</span>
                    </div>
                    <div className="text-xs text-gray-500">
                      <i className="fas fa-calendar mr-1 text-gray-400"></i>{formatDate(session.session_date)}
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Total: <span className="font-medium text-blue-700">{formatCurrency(session.total_fee || 0)}</span></span>
                      <span className="text-gray-500">Due: <span className="font-bold text-orange-700">{formatCurrency(session.remaining_amount || 0)}</span></span>
                    </div>
                    <div className="flex justify-end">
                      <button onClick={() => openModal(session)}
                        className="bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-1.5 text-xs">
                        <i className="fas fa-money-bill-wave"></i>Pay Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {/* Desktop: table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Patient</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Total Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Remaining</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {unpaidSessions.map((session) => (
                      <tr key={session.id} className="hover:bg-gray-50 transition-all duration-200">
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <i className="fas fa-user text-blue-600 text-xs"></i>
                            </div>
                            {getPatientName(session.patient_id)}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          <div className="flex items-center gap-1">
                            <i className="fas fa-calendar text-gray-400 text-xs"></i>{formatDate(session.session_date)}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          <div className="bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-200 inline-block">
                            <div className="font-bold text-blue-800">{formatCurrency(session.total_fee || 0)}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          <div className="bg-orange-50 px-2.5 py-1.5 rounded-lg border border-orange-200 inline-block">
                            <div className="font-bold text-orange-800">{formatCurrency(session.remaining_amount || 0)}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                            session.status === 'Unpaid' ? 'bg-red-100 text-red-800 border border-red-200' :
                            session.status === 'Paid' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                          }`}>
                            <i className={`fas fa-circle text-xs mr-1.5 ${
                              session.status === 'Unpaid' ? 'text-red-500' :
                              session.status === 'Paid' ? 'text-green-500' : 'text-yellow-500'
                            }`}></i>
                            {session.status === 'Partial' ? 'Remaining' : session.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                          <button onClick={() => openModal(session)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all duration-200 flex items-center gap-1.5 text-xs">
                            <i className="fas fa-money-bill-wave"></i>Pay Now
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* Payment History Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="px-4 sm:px-6 py-3 sm:py-5 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <h2 className="text-base sm:text-xl font-bold text-gray-800 flex items-center gap-2">
                <div className="p-1.5 sm:p-2 bg-green-600 rounded-lg">
                  <i className="fas fa-history text-white text-xs sm:text-sm"></i>
                </div>
                <span>Payment History</span>
                <span className="text-gray-400 font-normal text-sm">({Array.isArray(filteredPayments) ? filteredPayments.length : 0})</span>
              </h2>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-white px-2 sm:px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm flex-1 sm:flex-none">
                  <label className="hidden sm:inline text-xs font-medium text-gray-600 whitespace-nowrap">Filter by Date:</label>
                  <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}
                    className="border-0 text-xs sm:text-sm focus:ring-0 focus:outline-none w-full sm:w-auto" />
                </div>
                {dateFilter && (
                  <button onClick={clearDateFilter}
                    className="bg-gray-500 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-gray-600 transition-colors flex items-center gap-1 whitespace-nowrap">
                    <i className="fas fa-times"></i>
                    <span className="hidden sm:inline">Clear</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {!Array.isArray(filteredPayments) || filteredPayments.length === 0 ? (
            <div className="text-center py-10 px-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                <i className="fas fa-credit-card text-2xl text-gray-400"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No payments found</h3>
              <p className="text-gray-500 max-w-md mx-auto text-sm">No payment records in the database.</p>
            </div>
          ) : (
            <>
              {/* Mobile: card list */}
              <div className="md:hidden divide-y divide-gray-100">
                {Array.isArray(filteredPayments) && filteredPayments.map((payment) => (
                  <div key={payment.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/patient/${payment.patient_id}`}
                        className="text-sm font-semibold text-blue-600 hover:text-blue-800 truncate flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <i className="fas fa-user text-blue-600" style={{fontSize:'9px'}}></i>
                        </div>
                        {payment.patient_name || 'Unknown Patient'}
                      </Link>
                      <span className="text-sm font-bold text-green-700 flex-shrink-0">{formatCurrency(payment.amount)}</span>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
                      <span><i className="fas fa-calendar mr-1 text-gray-400"></i>{formatDate(payment.payment_date)}</span>
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium ${getPaymentMethodColor(payment.payment_method === 'Cash' ? 'CASH' : payment.payment_method === 'Zaad' ? 'ZAAD' : payment.payment_method === 'Edahb' ? 'Edahbm' : payment.payment_method)}`}>
                        {payment.payment_method}
                      </span>
                      {payment.session_id && <span className="text-blue-600">Session #{payment.session_id}</span>}
                    </div>
                    {payment.notes && <p className="text-xs text-gray-500 italic line-clamp-1">{payment.notes}</p>}
                  </div>
                ))}
              </div>
              {/* Desktop: table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Patient</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Method</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Session</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {Array.isArray(filteredPayments) && filteredPayments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-gray-50 transition-all duration-200">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <Link to={`/patient/${payment.patient_id}`} className="text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-2">
                            <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <i className="fas fa-user text-blue-600 text-xs"></i>
                            </div>
                            {payment.patient_name || 'Unknown Patient'}
                          </Link>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          <div className="flex items-center gap-1">
                            <i className="fas fa-calendar text-gray-400 text-xs"></i>{formatDate(payment.payment_date)}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          <div className="bg-green-50 px-2.5 py-1.5 rounded-lg border border-green-200 inline-block">
                            <div className="font-bold text-green-800">{formatCurrency(payment.amount)}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getPaymentMethodColor(payment.payment_method === 'Cash' ? 'CASH' : payment.payment_method === 'Zaad' ? 'ZAAD' : payment.payment_method === 'Edahb' ? 'Edahbm' : payment.payment_method)}`}>
                            <i className={`fas fa-${payment.payment_method === 'Cash' ? 'money-bill-wave' : payment.payment_method === 'Zaad' ? 'mobile-alt' : 'credit-card'} text-xs mr-1.5`}></i>
                            {payment.payment_method === 'Cash' ? 'CASH' :
                             payment.payment_method === 'Zaad' ? 'ZAAD' :
                             payment.payment_method === 'Edahb' ? 'Edahbm' :
                             payment.payment_method}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {payment.session_id ? (
                            <div className="bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-200 text-xs font-medium text-blue-800 inline-block">
                              Session #{payment.session_id}
                            </div>
                          ) : (
                            <span className="text-gray-400 italic">N/A</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {payment.notes ? (
                            <div className="bg-gray-50 p-2 rounded border text-xs max-w-xs line-clamp-2">{payment.notes}</div>
                          ) : (
                            <span className="text-gray-400 italic">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">Process Payment</h3>
                <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Session</label>
                <select
                  name="session_id"
                  value={formData.session_id}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  required
                >
                  <option value="">Select a session</option>
                  {Array.isArray(unpaidSessions) ? unpaidSessions.map(session => (
                    <option key={session.id} value={session.id}>
                      {getPatientName(session.patient_id)} - {formatDate(session.session_date)} - {formatCurrency(session.remaining_amount)} remaining
                    </option>
                  )) : []}
                </select>
                {formData.session_id && (() => {
                  const selectedSession = Array.isArray(unpaidSessions) ? unpaidSessions.find(s => s.id == formData.session_id) : null;
                  return selectedSession ? (
                    <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-800">
                        <strong>Patient:</strong> {getPatientName(selectedSession.patient_id)}<br/>
                        <strong>Date:</strong> {formatDate(selectedSession.session_date)}<br/>
                        <strong>Total Amount:</strong> {formatCurrency(selectedSession.total_fee || 0)}<br/>
                        <strong>Remaining Balance:</strong> {formatCurrency(selectedSession.remaining_amount || 0)}
                      </p>
                    </div>
                  ) : null;
                })()}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                <select
                  name="payment_method"
                  value={formData.payment_method}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  required
                >
                  <option value="Cash">Cash</option>
                  <option value="Zaad">Zaad</option>
                  <option value="Edahb">Edahb</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  rows="3"
                />
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-dental-600 text-white rounded-lg hover:bg-dental-700 transition-colors"
                >
                  Process Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default PaymentManagement