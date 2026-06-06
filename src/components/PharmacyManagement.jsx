import React, { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { medicinesAPI, salesAPI } from '../services/api'

const PharmacyManagement = () => {
  const [medicines, setMedicines] = useState([])
  const [recentSales, setRecentSales] = useState([])
  const [dailySales, setDailySales] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showSellModal, setShowSellModal] = useState(false)
  const [editingMedicine, setEditingMedicine] = useState(null)
  const [sellingMedicine, setSellingMedicine] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [showSalesReport, setShowSalesReport] = useState(true)
  const [sellQuantity, setSellQuantity] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    stock_quantity: 0,
    expiry_date: '',
    supplier: ''
  })

  useEffect(() => {
    fetchData()
    fetchDailySales('')
  }, [])

  const fetchData = async () => {
    try {
      const [medicinesRes, salesRes] = await Promise.all([
        medicinesAPI.getAll(),
        salesAPI.getRecent()
      ])
      
      setMedicines(medicinesRes.data)
      setRecentSales(salesRes.data)
    } catch (error) {
      toast.error('Failed to fetch data')
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchDailySales = async (date) => {
    try {
      const response = await salesAPI.getByDate(date)
      setDailySales(response.data)
    } catch (error) {
      console.error('Error fetching daily sales:', error)
    }
  }

  const handleDateChange = (date) => {
    setSelectedDate(date)
    fetchDailySales(date)
  }

  const clearDateFilter = () => {
    setSelectedDate('')
    fetchDailySales('')
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'stock_quantity' ? parseFloat(value) || 0 : value
    }))
  }

  const openModal = () => {
    setShowModal(true)
    setEditingMedicine(null)
    setFormData({
      name: '',
      description: '',
      price: 0,
      stock_quantity: 0,
      expiry_date: '',
      supplier: ''
    })
  }

  const handleEdit = (medicine) => {
    setEditingMedicine(medicine)
    setFormData({
      name: medicine.name,
      description: medicine.description || '',
      price: medicine.price,
      stock_quantity: medicine.stock_quantity,
      expiry_date: medicine.expiry_date ? medicine.expiry_date.split('T')[0] : '',
      supplier: medicine.supplier || ''
    })
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingMedicine) {
        await medicinesAPI.update(editingMedicine.id, formData)
        toast.success('Medicine updated successfully')
      } else {
        await medicinesAPI.create(formData)
        toast.success('Medicine created successfully')
      }
      setShowModal(false)
      fetchData()
    } catch (error) {
      toast.error('Failed to save medicine')
      console.error('Error saving medicine:', error)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      try {
        await medicinesAPI.delete(id)
        toast.success('Medicine deleted successfully')
        fetchData()
      } catch (error) {
        toast.error('Failed to delete medicine')
        console.error('Error deleting medicine:', error)
      }
    }
  }

  const handleSell = (medicine) => {
    setSellingMedicine(medicine)
    setSellQuantity(1)
    setShowSellModal(true)
  }

  const handleSellSubmit = async (e) => {
    e.preventDefault()
    if (!sellingMedicine) return

    const quantity = parseInt(sellQuantity)
    if (isNaN(quantity) || quantity <= 0) {
      toast.error('Please enter a valid quantity')
      return
    }
    if (quantity > sellingMedicine.stock_quantity) {
      toast.error('Quantity exceeds available stock')
      return
    }
    
    try {
      await medicinesAPI.sell(sellingMedicine.id, quantity)
      toast.success('Sale recorded and stock updated')
      setShowSellModal(false)
      setSellingMedicine(null)
      setSellQuantity(1)
      fetchData()
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to record sale'
      toast.error(message)
      console.error('Error selling medicine:', error)
    }
  }

  const closeSellModal = () => {
    setShowSellModal(false)
    setSellingMedicine(null)
    setSellQuantity(1)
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

  const getStockStatus = (quantity) => {
    if (quantity === 0) return { status: 'Out of Stock', color: 'bg-red-100 text-red-800' }
    if (quantity < 10) return { status: 'Low Stock', color: 'bg-yellow-100 text-yellow-800' }
    return { status: 'In Stock', color: 'bg-green-100 text-green-800' }
  }

  const isExpiringSoon = (expiryDate) => {
    if (!expiryDate) return false
    const expiry = new Date(expiryDate)
    const today = new Date()
    const diffTime = expiry - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays <= 30 && diffDays >= 0
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading pharmacy data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-green-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:py-6 gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent flex items-center gap-3">
                <div className="h-10 w-10 sm:h-12 sm:w-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <i className="fas fa-pills text-white text-sm sm:text-lg"></i>
                </div>
                <span className="hidden sm:inline">Pharmacy Management</span>
                <span className="sm:hidden">Pharmacy</span>
              </h1>
            </div>
            <button
              onClick={openModal}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-2 sm:gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-sm sm:text-base w-full sm:w-auto"
            >
              <i className="fas fa-plus"></i>
              <span className="hidden sm:inline">Add New Medicine</span>
              <span className="sm:hidden">Add Medicine</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <i className="fas fa-pills text-blue-600 text-xl"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Medicines</p>
                  <p className="text-2xl font-bold text-gray-900">{medicines.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center">
                    <i className="fas fa-chart-line text-green-600 text-xl"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Sales</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {dailySales?.summary ? formatCurrency(dailySales.summary.total_sales) : '$0.00'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center">
                    <i className="fas fa-shopping-cart text-purple-600 text-xl"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Items Sold</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {dailySales?.summary ? dailySales.summary.total_quantity : 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sales Report Toggle Button */}
          <div className="flex justify-center">
            <button
              onClick={() => setShowSalesReport(!showSalesReport)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
            >
              <i className="fas fa-chart-line"></i>
              {showSalesReport ? 'Hide Sales Report' : 'Show Sales Report'}
            </button>
          </div>

          {/* Sales Report - Conditional */}
          {showSalesReport && (
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <i className="fas fa-chart-line text-purple-600"></i>
                    Sales Report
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
                {dailySales && dailySales.summary ? (
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-purple-600">
                        {formatCurrency(dailySales.summary.total_sales)}
                      </div>
                      <div className="text-lg text-gray-600">Total Sales</div>
                    </div>
                    
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {dailySales.summary.total_quantity}
                      </div>
                      <div className="text-sm text-gray-600">Items Sold</div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <i className="fas fa-chart-line text-4xl text-gray-300 mb-2"></i>
                    <p className="text-gray-500">
                      {selectedDate ? 'No sales found for this date' : 'No sales data available'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Medicines List */}
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <i className="fas fa-pills text-blue-600"></i>
                Medicines ({medicines.length})
              </h2>
            </div>

            {medicines.length === 0 ? (
              <div className="p-12 text-center">
                <i className="fas fa-pills text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No medicines found</h3>
                <p className="text-gray-500 mb-6">Start by adding your first medicine to the inventory</p>
                <button onClick={openModal} className="bg-dental-600 text-white px-6 py-3 rounded-xl hover:bg-dental-700 transition-colors">
                  <i className="fas fa-plus mr-2"></i>Add First Medicine
                </button>
              </div>
            ) : (
              <>
                {/* Mobile: card list */}
                <div className="md:hidden divide-y divide-gray-100">
                  {medicines.map((medicine) => {
                    const stockStatus = getStockStatus(medicine.stock_quantity)
                    const expiringSoon = isExpiringSoon(medicine.expiry_date)
                    return (
                      <div key={medicine.id} className="p-4 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-semibold text-gray-900">{medicine.name}</div>
                            {medicine.description && (
                              <div className="text-xs text-gray-500 line-clamp-1">{medicine.description}</div>
                            )}
                          </div>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${stockStatus.color}`}>
                            {stockStatus.status}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                          <span><i className="fas fa-tag mr-1 text-gray-400"></i>{formatCurrency(medicine.price)}</span>
                          <span><i className="fas fa-boxes mr-1 text-gray-400"></i>Qty: {medicine.stock_quantity}</span>
                          {medicine.expiry_date && (
                            <span className={expiringSoon ? 'text-orange-600 font-medium' : ''}>
                              <i className="fas fa-calendar-times mr-1 text-gray-400"></i>
                              {formatDate(medicine.expiry_date)}{expiringSoon ? ' ⚠' : ''}
                            </span>
                          )}
                        </div>
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleSell(medicine)}
                            className="text-green-600 hover:text-green-800 p-1.5 hover:bg-green-50 rounded-lg transition-colors" title="Sell">
                            <i className="fas fa-shopping-cart text-sm"></i>
                          </button>
                          <button onClick={() => handleEdit(medicine)}
                            className="text-blue-600 hover:text-blue-800 p-1.5 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                            <i className="fas fa-edit text-sm"></i>
                          </button>
                          <button onClick={() => handleDelete(medicine.id)}
                            className="text-red-600 hover:text-red-800 p-1.5 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                            <i className="fas fa-trash text-sm"></i>
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
                {/* Desktop: table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Medicine</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expiry</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {medicines.map((medicine) => {
                        const stockStatus = getStockStatus(medicine.stock_quantity)
                        const expiringSoon = isExpiringSoon(medicine.expiry_date)
                        return (
                          <tr key={medicine.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3">
                              <div>
                                <div className="text-sm font-medium text-gray-900">{medicine.name}</div>
                                {medicine.description && (
                                  <div className="text-xs text-gray-500 truncate max-w-xs">{medicine.description}</div>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{formatCurrency(medicine.price)}</td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-900">{medicine.stock_quantity}</span>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${stockStatus.color}`}>
                                  {stockStatus.status}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              {medicine.expiry_date ? (
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-900">{formatDate(medicine.expiry_date)}</span>
                                  {expiringSoon && (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium text-orange-600 bg-orange-100">Expiring Soon</span>
                                  )}
                                </div>
                              ) : (
                                <span className="text-sm text-gray-400">No expiry date</span>
                              )}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                              <div className="flex justify-end gap-2">
                                <button onClick={() => handleSell(medicine)} className="text-green-600 hover:text-green-800 transition-colors p-1.5 hover:bg-green-50 rounded-lg" title="Sell">
                                  <i className="fas fa-shopping-cart"></i>
                                </button>
                                <button onClick={() => handleEdit(medicine)} className="text-blue-600 hover:text-blue-800 transition-colors p-1.5 hover:bg-blue-50 rounded-lg" title="Edit">
                                  <i className="fas fa-edit"></i>
                                </button>
                                <button onClick={() => handleDelete(medicine.id)} className="text-red-600 hover:text-red-800 transition-colors p-1.5 hover:bg-red-50 rounded-lg" title="Delete">
                                  <i className="fas fa-trash"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>

          {/* Recent Sales */}
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <i className="fas fa-history text-green-600"></i>
                  Recent Sales
                </h2>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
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
              {recentSales.length === 0 ? (
                <div className="text-center py-8">
                  <i className="fas fa-shopping-cart text-4xl text-gray-300 mb-2"></i>
                  <p className="text-gray-500">No recent sales</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentSales.map((sale, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                          <i className="fas fa-pills text-green-600"></i>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {sale.medicine_name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {formatDate(sale.payment_date)} - Qty: {sale.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="text-lg font-bold text-green-600">
                        {formatCurrency(sale.total_price)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  {editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Medicine Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                    placeholder="Enter medicine name"
                  />
                </div>

                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                    Price *
                  </label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    required
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label htmlFor="stock_quantity" className="block text-sm font-medium text-gray-700 mb-2">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    id="stock_quantity"
                    name="stock_quantity"
                    required
                    min="0"
                    value={formData.stock_quantity}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="expiry_date" className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    id="expiry_date"
                    name="expiry_date"
                    value={formData.expiry_date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows="3"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                    placeholder="Enter medicine description"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="supplier" className="block text-sm font-medium text-gray-700 mb-2">
                    Supplier
                  </label>
                  <input
                    type="text"
                    id="supplier"
                    name="supplier"
                    value={formData.supplier}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dental-500 focus:border-dental-500 transition-colors"
                    placeholder="Enter supplier name"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-dental-600 text-white rounded-lg hover:bg-dental-700 transition-colors"
                >
                  {editingMedicine ? 'Update Medicine' : 'Create Medicine'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sell Modal */}
      {showSellModal && sellingMedicine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full mx-4">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <i className="fas fa-shopping-cart text-green-600"></i>
                  Sell Medicine
                </h3>
                <button
                  onClick={closeSellModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
            </div>

            <form onSubmit={handleSellSubmit} className="p-6 space-y-6">
              {/* Medicine Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">{sellingMedicine.name}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Price:</span>
                    <span className="ml-2 font-medium">{formatCurrency(sellingMedicine.price)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">In Stock:</span>
                    <span className="ml-2 font-medium">{sellingMedicine.stock_quantity}</span>
                  </div>
                </div>
              </div>

              {/* Quantity Input */}
              <div>
                <label htmlFor="sellQuantity" className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity to Sell *
                </label>
                <input
                  type="number"
                  id="sellQuantity"
                  min="1"
                  max={sellingMedicine.stock_quantity}
                  value={sellQuantity}
                  onChange={(e) => setSellQuantity(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  placeholder="Enter quantity"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Maximum: {sellingMedicine.stock_quantity} units
                </p>
              </div>

              {/* Total Calculation */}
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">Total Amount:</span>
                  <span className="text-lg font-bold text-green-600">
                    {formatCurrency(sellingMedicine.price * sellQuantity)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={closeSellModal}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                >
                  <i className="fas fa-shopping-cart"></i>
                  Confirm Sale
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default PharmacyManagement