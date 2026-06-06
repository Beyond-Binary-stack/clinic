import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { dashboardAPI, dailyRevenueAPI } from '../services/api'

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState('')
  const [dailyRevenue, setDailyRevenue] = useState(null)
  const [showRevenueReport, setShowRevenueReport] = useState(false)

  useEffect(() => {
    fetchDashboardData()
    fetchDailyRevenue('')
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardAPI.getData()
      setDashboardData(response.data)
    } catch (err) {
      console.error('Dashboard error:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchDailyRevenue = async (date) => {
    try {
      const response = await dailyRevenueAPI.getByDate(date)
      setDailyRevenue(response.data)
    } catch (error) {
      console.error('Error fetching daily revenue:', error)
    }
  }

  const handleDateChange = (date) => {
    setSelectedDate(date)
    fetchDailyRevenue(date)
  }

  const clearDateFilter = () => {
    setSelectedDate('')
    fetchDailyRevenue('')
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-purple-200 px-4 sm:px-6 py-4 sm:py-6 shadow-lg">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
            <i className="fas fa-chart-line text-white text-sm sm:text-lg"></i>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Clinic Dashboard</h1>
          </div>
        </div>
        </div>
        
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Total Patients Card */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-purple-100 p-4 sm:p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <i className="fas fa-users text-white text-lg sm:text-xl"></i>
                  </div>
                </div>
                <div className="ml-3 sm:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Total Patients</p>
                  <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {dashboardData?.totalPatients || dashboardData?.total_patients || 0}
                  </p>
                </div>
              </div>
            </div>

            {/* Today's Sessions Card */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-green-100 p-4 sm:p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                    <i className="fas fa-stethoscope text-white text-lg sm:text-xl"></i>
                  </div>
                </div>
                <div className="ml-3 sm:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Today's Sessions</p>
                  <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {dashboardData?.todaySessions || dashboardData?.today_sessions || 0}
                  </p>
                </div>
              </div>
            </div>

            {/* Today's Appointments Card */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-purple-100 p-4 sm:p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                    <i className="fas fa-calendar-check text-white text-lg sm:text-xl"></i>
                  </div>
                </div>
                <div className="ml-3 sm:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Today's Appointments</p>
                  <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {dashboardData?.todayAppointmentsCount || dashboardData?.appointment_stats?.total || 0}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Revenue Report Toggle Button */}
          <div className="flex justify-center">
          <button 
              onClick={() => setShowRevenueReport(!showRevenueReport)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-semibold"
          >
              <i className="fas fa-chart-line"></i>
              {showRevenueReport ? 'Hide Revenue Report' : 'Show Revenue Report'}
          </button>
        </div>
        
          {/* Revenue Report - Conditional */}
          {showRevenueReport && (
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <i className="fas fa-chart-line text-purple-600"></i>
                  Revenue Report
                </h3>
                <div className="flex items-center gap-2">
              <input
                type="date"
                value={selectedDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                  />
                  {selectedDate && (
                    <button
                      onClick={clearDateFilter}
                      className="text-sm bg-gray-500 text-white px-3 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {selectedDate ? `Showing: ${formatDate(selectedDate)}` : 'Showing: All Time'}
              </p>
            </div>
            
            <div className="p-6">
              {dailyRevenue && dailyRevenue.summary ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-purple-600">
                      {formatCurrency(dailyRevenue.summary.total_revenue)}
                    </div>
                    <div className="text-lg text-gray-600">Total Revenue</div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {formatCurrency(dailyRevenue.summary.session_fees)}
                      </div>
                      <div className="text-sm text-gray-600">Session Fees</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {dailyRevenue.summary.session_count} sessions
                      </div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {formatCurrency(dailyRevenue.summary.medicine_sales)}
                      </div>
                      <div className="text-sm text-gray-600">Medicine Sales</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {dailyRevenue.summary.medicine_transactions} transactions
                  </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="fas fa-chart-line text-4xl text-gray-300 mb-2"></i>
                  <p className="text-gray-500">
                    {selectedDate ? 'No revenue found for this date' : 'No revenue data available'}
                  </p>
                </div>
              )}
                    </div>
                  </div>
                )}

          {/* Today's Appointments */}
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <i className="fas fa-calendar-day text-blue-600"></i>
                Today's Appointments
              </h2>
            </div>
            
            <div className="p-6">
              {dashboardData?.todayAppointments && dashboardData.todayAppointments.length > 0 ? (
                <div className="space-y-4">
                  {dashboardData.todayAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <i className="fas fa-user text-blue-600"></i>
                        </div>
                  <div>
                          <p className="font-medium text-gray-900">
                            {appointment.patient_name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {appointment.appointment_time || appointment.session_date} - {appointment.purpose || appointment.notes || 'No purpose specified'}
                          </p>
                        </div>
                      </div>
                      <Link
                        to={`/patient/${appointment.patient_id}`}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <i className="fas fa-eye"></i>
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="fas fa-calendar-times text-4xl text-gray-300 mb-2"></i>
                  <p className="text-gray-500">No appointments scheduled for today</p>
                  </div>
                )}
            </div>
          </div>

          {/* Recent Sessions */}
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <i className="fas fa-history text-green-600"></i>
                Recent Sessions
              </h2>
            </div>
            
            <div className="p-6">
              {dashboardData?.recentSessions && dashboardData.recentSessions.length > 0 ? (
                <div className="space-y-4">
                  {dashboardData.recentSessions.slice(0, 5).map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                          <i className="fas fa-stethoscope text-green-600"></i>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {session.patient_name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {formatDate(session.session_date)} - {formatCurrency(session.session_fee || 0)}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        session.status === 'Paid' ? 'bg-green-100 text-green-800' :
                        session.status === 'Partial' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {session.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="fas fa-stethoscope text-4xl text-gray-300 mb-2"></i>
                  <p className="text-gray-500">No recent sessions found</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Dashboard