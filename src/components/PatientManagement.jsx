import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { patientsAPI } from '../services/api'

const PatientManagement = () => {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingPatient, setEditingPatient] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState('table') // 'table' or 'cards'
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    date_of_birth: '',
    gender: ''
  })

  useEffect(() => {
    fetchPatients()
  }, [])

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const fetchPatients = async () => {
    try {
      const response = await patientsAPI.getAll()
      setPatients(response.data)
    } catch (error) {
      toast.error('Failed to fetch patients')
      console.error('Error fetching patients:', error)
    } finally {
      setLoading(false)
    }
  }

  // Memoized filtered patients for performance
  const filteredPatients = useMemo(() => {
    if (!debouncedSearchTerm.trim()) {
      return patients
    }

    const searchLower = debouncedSearchTerm.toLowerCase()
    return patients.filter(patient => 
      patient.name.toLowerCase().includes(searchLower) ||
      patient.phone?.toLowerCase().includes(searchLower) ||
      patient.email?.toLowerCase().includes(searchLower) ||
      patient.address?.toLowerCase().includes(searchLower)
    )
  }, [patients, debouncedSearchTerm])

  // Memoized search handlers for performance
  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value)
  }, [])

  const clearSearch = useCallback(() => {
    setSearchTerm('')
    setDebouncedSearchTerm('')
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      if (editingPatient) {
        await patientsAPI.update(editingPatient.id, formData)
        toast.success('Patient updated successfully')
      } else {
        await patientsAPI.create(formData)
        toast.success('Patient added successfully')
      }
      
      fetchPatients()
      closeModal()
    } catch (error) {
      toast.error(editingPatient ? 'Failed to update patient' : 'Failed to add patient')
      console.error('Error:', error)
    }
  }

  const handleEdit = (patient) => {
    setEditingPatient(patient)
    setFormData({
      name: patient.name,
      phone: patient.phone,
      email: patient.email,
      address: patient.address,
      date_of_birth: patient.date_of_birth,
      gender: patient.gender
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      try {
        await patientsAPI.delete(id)
        toast.success('Patient deleted successfully')
        fetchPatients()
      } catch (error) {
        toast.error('Failed to delete patient')
        console.error('Error deleting patient:', error)
      }
    }
  }

  const openModal = () => {
    setEditingPatient(null)
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      date_of_birth: '',
      gender: ''
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingPatient(null)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dental-600"></div>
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
                  <i className="fas fa-users text-white text-sm sm:text-lg"></i>
                </div>
                <span className="hidden sm:inline">Patient Management</span>
                <span className="sm:hidden">Patients</span>
              </h1>
            </div>
            <button
              onClick={openModal}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-2 sm:gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-sm sm:text-base w-full sm:w-auto"
            >
              <i className="fas fa-plus"></i>
              <span className="hidden sm:inline">Add New Patient</span>
              <span className="sm:hidden">Add Patient</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and View Controls */}
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-search text-gray-400"></i>
                </div>
                <input
                  type="text"
                  placeholder="Search patients by name, phone, email, or address..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                />
                {searchTerm && (
                  <button
                    onClick={clearSearch}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    <i className="fas fa-times text-gray-400 hover:text-gray-600"></i>
                  </button>
                )}
              </div>
            </div>

            {/* View Toggle and Stats */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* View Mode Toggle */}
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('table')}
                  className={`px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'table'
                      ? 'bg-white text-dental-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <i className="fas fa-table sm:mr-2"></i>
                  <span className="hidden sm:inline">Table</span>
                </button>
                <button
                  onClick={() => setViewMode('cards')}
                  className={`px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'cards'
                      ? 'bg-white text-dental-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <i className="fas fa-th-large sm:mr-2"></i>
                  <span className="hidden sm:inline">Cards</span>
                </button>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <i className="fas fa-users"></i>
                <span className="text-xs sm:text-sm">
                  {searchTerm ? `${filteredPatients.length} of ${patients.length} patients` : `${patients.length} patients`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {filteredPatients.length > 0 ? (
          viewMode === 'table' ? (
            /* Table View */
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              {/* Mobile: card list */}
              <div className="md:hidden divide-y divide-gray-100">
                {filteredPatients.map((patient) => (
                  <div key={patient.id} className="p-4 space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-medium text-blue-600">{getInitials(patient.name)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link to={`/patient/${patient.id}`}
                          className="text-sm font-semibold text-blue-600 hover:text-blue-800 truncate block">
                          {patient.name}
                        </Link>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <span>{patient.gender || 'N/A'}</span>
                          {patient.date_of_birth && <><span>·</span><span>{formatDate(patient.date_of_birth)}</span></>}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 space-y-0.5 pl-12">
                      {patient.phone && <div><i className="fas fa-phone mr-1 text-gray-400"></i>{patient.phone}</div>}
                      {patient.email && <div className="truncate"><i className="fas fa-envelope mr-1 text-gray-400"></i>{patient.email}</div>}
                    </div>
                    <div className="flex justify-end gap-2">
                      <Link to={`/patient/${patient.id}`}
                        className="text-blue-600 hover:text-blue-800 p-1.5 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                        <i className="fas fa-user text-xs"></i>
                      </Link>
                      <button onClick={() => handleEdit(patient)}
                        className="text-blue-600 hover:text-blue-800 p-1.5 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                        <i className="fas fa-edit text-xs"></i>
                      </button>
                      <button onClick={() => handleDelete(patient.id)}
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
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date of Birth</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gender</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredPatients.map((patient) => (
                      <tr key={patient.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-medium text-blue-600">{getInitials(patient.name)}</span>
                            </div>
                            <Link to={`/patient/${patient.id}`}
                              className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                              {patient.name}
                            </Link>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {patient.phone && (
                              <div className="flex items-center gap-2">
                                <i className="fas fa-phone text-gray-400 w-4"></i>{patient.phone}
                              </div>
                            )}
                            {patient.email && (
                              <div className="flex items-center gap-2 mt-1">
                                <i className="fas fa-envelope text-gray-400 w-4"></i>{patient.email}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {patient.date_of_birth ? formatDate(patient.date_of_birth) : 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                            {patient.gender || 'N/A'}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end gap-2">
                            <Link to={`/patient/${patient.id}`}
                              className="text-blue-600 hover:text-blue-800 transition-colors" title="View Profile">
                              <i className="fas fa-user w-4"></i>
                            </Link>
                            <button onClick={() => handleEdit(patient)}
                              className="text-blue-600 hover:text-blue-800 transition-colors" title="Edit Patient">
                              <i className="fas fa-edit w-4"></i>
                            </button>
                            <button onClick={() => handleDelete(patient.id)}
                              className="text-red-600 hover:text-red-800 transition-colors" title="Delete Patient">
                              <i className="fas fa-trash w-4"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* Card View */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPatients.map((patient) => (
                <div key={patient.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-12 w-12 rounded-full bg-dental-100 flex items-center justify-center">
                        <span className="text-lg font-medium text-dental-600">
                          {getInitials(patient.name)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <Link
                          to={`/patient/${patient.id}`}
                          className="text-lg font-semibold text-gray-900 hover:text-dental-600 transition-colors"
                        >
                          {patient.name}
                        </Link>
                        <p className="text-sm text-gray-500">
                          {patient.gender || 'N/A'} • {patient.date_of_birth ? formatDate(patient.date_of_birth) : 'No DOB'}
                        </p>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-2 mb-6">
                      {patient.phone && (
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <i className="fas fa-phone text-gray-400 w-4"></i>
                          {patient.phone}
                        </div>
                      )}
                      {patient.email && (
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <i className="fas fa-envelope text-gray-400 w-4"></i>
                          {patient.email}
                        </div>
                      )}
                      {patient.address && (
                        <div className="flex items-start gap-3 text-sm text-gray-600">
                          <i className="fas fa-map-marker-alt text-gray-400 w-4 mt-0.5"></i>
                          <span className="line-clamp-2">{patient.address}</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/patient/${patient.id}`}
                          className="text-dental-600 hover:text-dental-700 transition-colors"
                          title="View Profile"
                        >
                          <i className="fas fa-user"></i>
                        </Link>
                        <button
                          onClick={() => handleEdit(patient)}
                          className="text-blue-600 hover:text-blue-700 transition-colors"
                          title="Edit Patient"
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button
                          onClick={() => handleDelete(patient.id)}
                          className="text-red-600 hover:text-red-700 transition-colors"
                          title="Delete Patient"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          /* No Results */
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
            <div className="max-w-md mx-auto">
              <i className="fas fa-search text-6xl text-gray-300 mb-4"></i>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchTerm ? `No patients found matching "${searchTerm}"` : 'No patients found'}
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first patient'}
              </p>
              {searchTerm ? (
                <button
                  onClick={clearSearch}
                  className="bg-dental-600 hover:bg-dental-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  Clear Search
                </button>
              ) : (
                <button
                  onClick={openModal}
                  className="bg-dental-600 hover:bg-dental-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  Add First Patient
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Patient Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingPatient ? 'Edit Patient' : 'Add New Patient'}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="date_of_birth" className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    id="date_of_birth"
                    name="date_of_birth"
                    value={formData.date_of_birth}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                    Gender
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                />
              </div>
              
              <div className="flex justify-end gap-4 pt-6 border-t">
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
                  {editingPatient ? 'Update Patient' : 'Add Patient'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default PatientManagement