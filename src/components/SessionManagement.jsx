import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { sessionsAPI, patientsAPI, medicinesAPI } from '../services/api'

const SessionManagement = () => {
  const [sessions, setSessions] = useState([])
  const [patients, setPatients] = useState([])
  const [medicines, setMedicines] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingSession, setEditingSession] = useState(null)
  const [dateFilter, setDateFilter] = useState('')
  const [formData, setFormData] = useState({
    patient_id: '',
    session_date: new Date().toISOString().split('T')[0],
    session_fee: 0,
    notes: '',
    medicines: []
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [sessionsRes, patientsRes, medicinesRes] = await Promise.all([
        sessionsAPI.getAll(),
        patientsAPI.getAll(),
        medicinesAPI.getAll()
      ])
      
      setSessions(sessionsRes.data)
      setPatients(patientsRes.data)
      setMedicines(medicinesRes.data)
    } catch (error) {
      toast.error('Failed to fetch data')
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const addMedicine = () => {
    setFormData(prev => ({
      ...prev,
      medicines: [...prev.medicines, { medicine_id: '', quantity: 1, unit_price: 0 }]
    }))
  }

  const removeMedicine = (index) => {
    setFormData(prev => ({
      ...prev,
      medicines: prev.medicines.filter((_, i) => i !== index)
    }))
  }

  const updateMedicine = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      medicines: prev.medicines.map((medicine, i) => {
        if (i === index) {
          const updatedMedicine = { ...medicine, [field]: value }
          
          // Auto-populate unit price when medicine is selected
          if (field === 'medicine_id' && value) {
            const selectedMedicine = medicines.find(m => m.id == value)
            if (selectedMedicine) {
              updatedMedicine.unit_price = parseFloat(selectedMedicine.price).toFixed(2)
            }
          }
          
          return updatedMedicine
        }
        return medicine
      })
    }))
  }

  const resetForm = () => {
    setFormData({
      patient_id: '',
      session_date: new Date().toISOString().split('T')[0],
      session_fee: 0,
      notes: '',
      medicines: []
    })
  }

  const openModal = () => {
    setShowModal(true)
    setEditingSession(null)
    resetForm()
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingSession(null)
    resetForm()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const sessionData = {
        patient_id: parseInt(formData.patient_id),
        session_date: formData.session_date,
        session_fee: Math.round(parseFloat(formData.session_fee) * 100) / 100, // Fix floating point precision
        notes: formData.notes,
        medicines: formData.medicines.map(medicine => ({
          ...medicine,
          medicine_id: parseInt(medicine.medicine_id),
          quantity: parseInt(medicine.quantity),
          unit_price: Math.round(parseFloat(medicine.unit_price) * 100) / 100 // Fix floating point precision
        }))
      }

      if (editingSession) {
        await sessionsAPI.update(editingSession.id, sessionData)
        toast.success('Session updated successfully')
      } else {
        await sessionsAPI.create(sessionData)
        toast.success('Session created successfully')
      }
      
      closeModal()
      fetchData()
    } catch (error) {
      toast.error('Failed to save session')
      console.error('Error saving session:', error)
    }
  }

  const handleEdit = (session) => {
    setEditingSession(session)
    setFormData({
      patient_id: session.patient_id.toString(),
      session_date: session.session_date,
      session_fee: session.session_fee,
      notes: session.notes || '',
      medicines: session.medicines.map(medicine => ({
        medicine_id: medicine.medicine_id.toString(),
        quantity: medicine.quantity,
        unit_price: medicine.unit_price
      }))
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this session?')) {
      try {
        await sessionsAPI.delete(id)
        toast.success('Session deleted successfully')
        fetchData()
      } catch (error) {
        toast.error('Failed to delete session')
        console.error('Error deleting session:', error)
      }
    }
  }

  const filterSessionsByDate = (sessions) => {
    if (!dateFilter) return sessions
    return sessions.filter(session => session.session_date === dateFilter)
  }

  const clearDateFilter = () => {
    setDateFilter('')
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  const getPatientName = (patientId) => {
    const patient = patients.find(p => p.id === patientId)
    return patient ? patient.name : 'Unknown Patient'
  }

  const getMedicineName = (medicineId) => {
    const medicine = medicines.find(m => m.id === medicineId)
    return medicine ? medicine.name : 'Unknown Medicine'
  }

  const calculateTotal = () => {
    const sessionFee = parseFloat(formData.session_fee) || 0
    const medicineTotal = formData.medicines.reduce((total, medicine) => {
      const quantity = parseInt(medicine.quantity) || 0
      const unitPrice = parseFloat(medicine.unit_price) || 0
      return total + (quantity * unitPrice)
    }, 0)
    return Math.round((sessionFee + medicineTotal) * 100) / 100
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dental-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading sessions...</p>
        </div>
      </div>
    )
  }

  const filteredSessions = Array.isArray(sessions) ? filterSessionsByDate(sessions) : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:py-6 gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-3">
                <div className="h-10 w-10 sm:h-12 sm:w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <i className="fas fa-stethoscope text-white text-sm sm:text-lg"></i>
                </div>
                <span className="hidden sm:inline">Session Management</span>
                <span className="sm:hidden">Sessions</span>
              </h1>
            </div>
            <button
              onClick={openModal}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-2 sm:gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-sm sm:text-base w-full sm:w-auto"
            >
              <i className="fas fa-plus"></i>
              <span className="hidden sm:inline">Add New Session</span>
              <span className="sm:hidden">Add Session</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Sessions Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="px-4 sm:px-6 py-3 sm:py-5 border-b border-gray-200 bg-gradient-to-r from-dental-50 to-blue-50">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <h2 className="text-base sm:text-xl font-bold text-gray-800 flex items-center gap-2">
                <div className="p-1.5 sm:p-2 bg-dental-600 rounded-lg">
                  <i className="fas fa-list text-white text-xs sm:text-sm"></i>
                </div>
                <span>Sessions</span>
                <span className="text-gray-400 font-normal text-sm">({Array.isArray(filteredSessions) ? filteredSessions.length : 0})</span>
              </h2>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-white px-2 sm:px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm flex-1 sm:flex-none">
                  <label htmlFor="dateFilter" className="hidden sm:inline text-xs font-medium text-gray-600 whitespace-nowrap">
                    Filter by Date:
                  </label>
                  <input
                    type="date"
                    id="dateFilter"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="border-0 text-xs sm:text-sm focus:ring-0 focus:outline-none w-full sm:w-auto"
                  />
                </div>
                {dateFilter && (
                  <button
                    onClick={clearDateFilter}
                    className="bg-gray-500 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-gray-600 transition-colors flex items-center gap-1 shadow-sm whitespace-nowrap"
                  >
                    <i className="fas fa-times"></i>
                    <span className="hidden sm:inline">Clear</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {!Array.isArray(filteredSessions) || filteredSessions.length === 0 ? (
            <div className="p-16 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                <i className="fas fa-stethoscope text-3xl text-gray-400"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {dateFilter ? 'No sessions found for this date' : 'No sessions found'}
              </h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                {dateFilter ? 'Try selecting a different date or clear the filter' : 'Start by adding your first session to begin managing patient treatments'}
              </p>
              {!dateFilter && (
                <button
                  onClick={openModal}
                  className="bg-dental-600 text-white px-8 py-4 rounded-xl hover:bg-dental-700 transition-all duration-200 flex items-center gap-3 mx-auto shadow-lg hover:shadow-xl"
                >
                  <i className="fas fa-plus"></i>
                  Add First Session
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Mobile: card list */}
              <div className="md:hidden divide-y divide-gray-100">
                {Array.isArray(filteredSessions) ? filteredSessions.map((session) => (
                  <div key={session.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/patient/${session.patient_id}`}
                        className="text-sm font-semibold text-blue-600 hover:text-blue-800 truncate leading-tight flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <i className="fas fa-user text-blue-600" style={{fontSize:'9px'}}></i>
                        </div>
                        {getPatientName(session.patient_id)}
                      </Link>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 ${
                        session.status === 'Unpaid' ? 'bg-red-100 text-red-800' :
                        session.status === 'Paid'   ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>{session.status === 'Partial' ? 'Remaining' : session.status}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        <i className="fas fa-calendar mr-1 text-gray-400"></i>{formatDate(session.session_date)}
                      </span>
                      <span className="text-sm font-bold text-green-700">${session.total_fee || session.session_fee}</span>
                    </div>
                    {session.medicines && session.medicines.length > 0 && (
                      <p className="text-xs text-blue-600">
                        <i className="fas fa-pills mr-1"></i>{session.medicines.length} medicine{session.medicines.length > 1 ? 's' : ''}
                      </p>
                    )}
                    {session.notes && (
                      <p className="text-xs text-gray-500 line-clamp-1 italic">{session.notes}</p>
                    )}
                    <div className="flex justify-end gap-2 pt-1">
                      <button onClick={() => handleEdit(session)}
                        className="text-blue-600 hover:text-blue-800 p-1.5 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                        <i className="fas fa-edit text-xs"></i>
                      </button>
                      <button onClick={() => handleDelete(session.id)}
                        className="text-red-600 hover:text-red-800 p-1.5 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                        <i className="fas fa-trash text-xs"></i>
                      </button>
                    </div>
                  </div>
                )) : []}
              </div>

              {/* Desktop: table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Patient</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Total Fee</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Medicines</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Notes</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {Array.isArray(filteredSessions) ? filteredSessions.map((session) => (
                      <tr key={session.id} className="hover:bg-gray-50 transition-all duration-200">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <Link to={`/patient/${session.patient_id}`}
                            className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-2">
                            <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <i className="fas fa-user text-blue-600 text-xs"></i>
                            </div>
                            {getPatientName(session.patient_id)}
                          </Link>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          <div className="flex items-center gap-1">
                            <i className="fas fa-calendar text-gray-400 text-xs"></i>
                            {formatDate(session.session_date)}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          <div className="bg-green-50 px-3 py-1.5 rounded-lg border border-green-200 inline-block">
                            <div className="font-bold text-green-800">${session.total_fee || session.session_fee}</div>
                            {session.medicines && session.medicines.length > 0 && (
                              <div className="text-xs text-green-600">Session: ${session.session_fee} + Meds: ${((session.total_fee || session.session_fee) - session.session_fee).toFixed(2)}</div>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {session.medicines && session.medicines.length > 0 ? (
                            <div className="space-y-1">
                              {session.medicines.map((medicine, index) => (
                                <div key={index} className="bg-blue-50 px-2 py-1 rounded border border-blue-200 text-xs">
                                  <div className="font-medium text-blue-800">{getMedicineName(medicine.medicine_id)}</div>
                                  <div className="text-blue-600">Qty: {medicine.quantity} × ${medicine.unit_price}</div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <span className="text-gray-400 text-xs italic">No medicines</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900 max-w-xs">
                          {session.notes ? (
                            <div className="bg-gray-50 p-2 rounded border text-xs line-clamp-2">{session.notes}</div>
                          ) : (
                            <span className="text-gray-400 text-xs italic">No notes</span>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                            session.status === 'Unpaid' ? 'bg-red-100 text-red-800 border border-red-200' :
                            session.status === 'Paid'   ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                          }`}>
                            <i className={`fas fa-circle text-xs mr-1.5 ${
                              session.status === 'Unpaid' ? 'text-red-500' :
                              session.status === 'Paid'   ? 'text-green-500' : 'text-yellow-500'
                            }`}></i>
                            {session.status === 'Partial' ? 'Remaining' : session.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleEdit(session)}
                              className="text-blue-600 hover:text-blue-800 transition-colors p-1.5 hover:bg-blue-50 rounded-lg" title="Edit session">
                              <i className="fas fa-edit"></i>
                            </button>
                            <button onClick={() => handleDelete(session.id)}
                              className="text-red-600 hover:text-red-800 transition-colors p-1.5 hover:bg-red-50 rounded-lg" title="Delete session">
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    )) : []}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  {editingSession ? 'Edit Session' : 'Add New Session'}
                </h3>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Patient *
                  </label>
                  <select
                    name="patient_id"
                    value={formData.patient_id}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  >
                    <option value="">Select a patient</option>
                    {patients.map(patient => (
                      <option key={patient.id} value={patient.id}>
                        {patient.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Session Date *
                  </label>
                  <input
                    type="date"
                    name="session_date"
                    value={formData.session_date}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Session Fee *
                  </label>
                  <input
                    type="number"
                    name="session_fee"
                    value={formData.session_fee}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  placeholder="Enter session notes..."
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="block text-sm font-medium text-gray-700">
                    Medicines
                  </label>
                  <button
                    type="button"
                    onClick={addMedicine}
                    className="bg-dental-100 text-dental-700 px-4 py-2 rounded-lg hover:bg-dental-200 transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-plus"></i>
                    Add Medicine
                  </button>
                </div>

                {/* Total Calculation Display */}
                {formData.medicines.length > 0 && (
                  <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-medium text-blue-900">Session Total Calculation</h4>
                        <div className="text-sm text-blue-700 mt-1">
                          Session Fee: ${(parseFloat(formData.session_fee) || 0).toFixed(2)}
                          {formData.medicines.some(m => m.medicine_id && m.quantity && m.unit_price) && (
                            <>
                              <br />
                              + Medicine Costs: ${formData.medicines.reduce((total, medicine) => {
                                const quantity = parseInt(medicine.quantity) || 0
                                const unitPrice = parseFloat(medicine.unit_price) || 0
                                return total + (quantity * unitPrice)
                              }, 0).toFixed(2)}
                            </>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-900">
                          ${calculateTotal().toFixed(2)}
                        </div>
                        <div className="text-sm text-blue-600">Total Amount</div>
                      </div>
                    </div>
                  </div>
                )}

                {formData.medicines.map((medicine, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Medicine
                      </label>
                      <select
                        value={medicine.medicine_id}
                        onChange={(e) => updateMedicine(index, 'medicine_id', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                      >
                        <option value="">Select medicine</option>
                        {medicines.map(med => (
                          <option key={med.id} value={med.id}>
                            {med.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Quantity
                      </label>
                      <input
                        type="number"
                        value={medicine.quantity}
                        onChange={(e) => updateMedicine(index, 'quantity', e.target.value)}
                        min="1"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Unit Price (from Pharmacy)
                      </label>
                      <input
                        type="number"
                        value={medicine.unit_price}
                        onChange={(e) => updateMedicine(index, 'unit_price', e.target.value)}
                        min="0"
                        step="0.01"
                        readOnly={medicine.medicine_id !== ''}
                        className={`w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors ${
                          medicine.medicine_id !== '' ? 'bg-gray-100 cursor-not-allowed' : ''
                        }`}
                        title={medicine.medicine_id !== '' ? 'Price automatically set from pharmacy database' : 'Enter price manually'}
                      />
                      {medicine.medicine_id !== '' && (
                        <p className="text-xs text-green-600 mt-1">
                          ✓ Price from pharmacy database
                        </p>
                      )}
                    </div>

                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() => removeMedicine(index)}
                        className="w-full bg-red-100 text-red-700 px-3 py-2 rounded-lg hover:bg-red-200 transition-colors flex items-center justify-center gap-2"
                      >
                        <i className="fas fa-trash"></i>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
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
                  {editingSession ? 'Update Session' : 'Create Session'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default SessionManagement