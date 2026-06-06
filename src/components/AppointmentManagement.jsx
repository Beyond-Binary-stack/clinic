import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { appointmentsAPI, patientsAPI } from '../services/api'

const AppointmentManagement = () => {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState(null)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [formData, setFormData] = useState({
    patient_id: '',
    appointment_date: new Date().toISOString().split('T')[0],
    appointment_time: '',
    purpose: '',
    notes: ''
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [appointmentsRes, patientsRes] = await Promise.all([
        appointmentsAPI.getAll(),
        patientsAPI.getAll()
      ])
      
      setAppointments(appointmentsRes.data)
      setPatients(patientsRes.data)
    } catch (error) {
      toast.error('Failed to fetch data')
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchAppointmentsByDate = async (date) => {
    try {
      const response = await appointmentsAPI.getByDate(date)
      setAppointments(response.data)
    } catch (error) {
      toast.error('Failed to fetch appointments for date')
      console.error('Error fetching appointments:', error)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const resetForm = () => {
    setFormData({
      patient_id: '',
      appointment_date: new Date().toISOString().split('T')[0],
      appointment_time: '',
      purpose: '',
      notes: ''
    })
  }

  const openModal = () => {
    setShowModal(true)
    setEditingAppointment(null)
    resetForm()
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingAppointment(null)
    resetForm()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const appointmentData = {
        patient_id: parseInt(formData.patient_id),
        appointment_date: formData.appointment_date,
        appointment_time: formData.appointment_time,
        purpose: formData.purpose,
        notes: formData.notes
      }

      if (editingAppointment) {
        await appointmentsAPI.update(editingAppointment.id, appointmentData)
        toast.success('Appointment updated successfully')
      } else {
        await appointmentsAPI.create(appointmentData)
        toast.success('Appointment created successfully')
      }
      
      closeModal()
      fetchData()
    } catch (error) {
      toast.error('Failed to save appointment')
      console.error('Error saving appointment:', error)
    }
  }

  const handleEdit = (appointment) => {
    setEditingAppointment(appointment)
    setFormData({
      patient_id: appointment.patient_id.toString(),
      appointment_date: appointment.appointment_date,
      appointment_time: appointment.appointment_time,
      purpose: appointment.purpose || '',
      notes: appointment.notes || ''
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      try {
        await appointmentsAPI.delete(id)
        toast.success('Appointment deleted successfully')
        fetchData()
      } catch (error) {
        toast.error('Failed to delete appointment')
        console.error('Error deleting appointment:', error)
      }
    }
  }

  const handleDateChange = (date) => {
    setSelectedDate(date)
    fetchAppointmentsByDate(date)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A'
    const [hours, minutes] = timeString.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${ampm}`
  }

  const getPatientName = (patientId) => {
    const patient = patients.find(p => p.id === patientId)
    return patient ? patient.name : 'Unknown Patient'
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      scheduled: { color: 'bg-blue-100 text-blue-800', text: 'Scheduled' },
      completed: { color: 'bg-green-100 text-green-800', text: 'Completed' },
      cancelled: { color: 'bg-red-100 text-red-800', text: 'Cancelled' },
      no_show: { color: 'bg-orange-100 text-orange-800', text: 'No Show' }
    }
    const config = statusConfig[status] || statusConfig.scheduled
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.text}
      </span>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dental-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading appointments...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:py-6 gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-3">
                <div className="h-10 w-10 sm:h-12 sm:w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <i className="fas fa-calendar-plus text-white text-sm sm:text-lg"></i>
                </div>
                <span className="hidden sm:inline">Appointment Management</span>
                <span className="sm:hidden">Appointments</span>
              </h1>
            </div>
            <button 
              onClick={openModal}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-2 sm:gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-sm sm:text-base w-full sm:w-auto"
            >
              <i className="fas fa-plus"></i>
              <span className="hidden sm:inline">Schedule Appointment</span>
              <span className="sm:hidden">Add Appointment</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gray-50">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <h2 className="text-base sm:text-xl font-semibold text-gray-800 flex items-center gap-2">
                <i className="fas fa-calendar text-dental-600"></i>
                <span>Appointments</span>
                <span className="text-gray-400 font-normal text-sm">({appointments.length})</span>
              </h2>
              <div className="flex items-center gap-2">
                <label htmlFor="dateFilter" className="hidden sm:inline text-xs font-medium text-gray-600 whitespace-nowrap">
                  Filter by Date:
                </label>
                <input
                  type="date"
                  id="dateFilter"
                  value={selectedDate}
                  onChange={(e) => handleDateChange(e.target.value)}
                  className="border border-gray-300 rounded-lg px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors w-full sm:w-auto"
                />
              </div>
            </div>
          </div>

          {appointments.length === 0 ? (
            <div className="p-12 text-center">
              <i className="fas fa-calendar-times text-6xl text-gray-300 mb-4"></i>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
              <p className="text-gray-500 mb-6">Start by scheduling your first appointment</p>
              <button
                onClick={openModal}
                className="bg-dental-600 text-white px-6 py-3 rounded-xl hover:bg-dental-700 transition-colors"
              >
                <i className="fas fa-plus mr-2"></i>
                Schedule First Appointment
              </button>
            </div>
          ) : (
            <>
              {/* Mobile: card list */}
              <div className="md:hidden divide-y divide-gray-100">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/patient/${appointment.patient_id}`}
                        className="text-sm font-semibold text-blue-600 hover:text-blue-800 truncate leading-tight"
                      >
                        {getPatientName(appointment.patient_id)}
                      </Link>
                      {getStatusBadge(appointment.status || 'scheduled')}
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                      <span><i className="fas fa-calendar mr-1 text-gray-400"></i>{formatDate(appointment.appointment_date || appointment.date)}</span>
                      <span><i className="fas fa-clock mr-1 text-gray-400"></i>{formatTime(appointment.appointment_time || appointment.time)}</span>
                    </div>
                    {appointment.purpose && (
                      <p className="text-xs text-gray-600 line-clamp-1">
                        <i className="fas fa-tag mr-1 text-gray-400"></i>{appointment.purpose}
                      </p>
                    )}
                    <div className="flex justify-end gap-2 pt-1">
                      <button onClick={() => handleEdit(appointment)}
                        className="text-blue-600 hover:text-blue-800 p-1.5 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                        <i className="fas fa-edit text-xs"></i>
                      </button>
                      <button onClick={() => handleDelete(appointment.id)}
                        className="text-red-600 hover:text-red-800 p-1.5 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                        <i className="fas fa-trash text-xs"></i>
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
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purpose</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {appointments.map((appointment) => (
                      <tr key={appointment.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <Link to={`/patient/${appointment.patient_id}`}
                            className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                            {getPatientName(appointment.patient_id)}
                          </Link>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{formatDate(appointment.appointment_date || appointment.date)}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{formatTime(appointment.appointment_time || appointment.time)}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{appointment.purpose || <span className="text-gray-400">—</span>}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{getStatusBadge(appointment.status || 'scheduled')}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleEdit(appointment)}
                              className="text-blue-600 hover:text-blue-800 transition-colors" title="Edit appointment">
                              <i className="fas fa-edit"></i>
                            </button>
                            <button onClick={() => handleDelete(appointment.id)}
                              className="text-red-600 hover:text-red-800 transition-colors" title="Delete appointment">
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                {editingAppointment ? 'Edit Appointment' : 'Schedule New Appointment'}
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
                    Date *
                  </label>
                  <input
                    type="date"
                    name="appointment_date"
                    value={formData.appointment_date}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time *
                  </label>
                  <input
                    type="time"
                    name="appointment_time"
                    value={formData.appointment_time}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  />
              </div>
              
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Purpose
                  </label>
                <input
                  type="text"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                    placeholder="e.g., Consultation, Cleaning, Treatment"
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
                  placeholder="Additional notes about the appointment..."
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
                  {editingAppointment ? 'Update Appointment' : 'Schedule Appointment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AppointmentManagement