// Mock data for demo purposes with Arabic names
const today = new Date().toISOString().split('T')[0];

const mockData = {
  patients: [
    { id: 1,  name: 'Ahmed Mohamed Ali',    email: 'ahmed@example.com',    phone: '123-456-7890', address: 'Nile Street, Cairo',            date_of_birth: '1990-01-01', gender: 'Male',   created_at: '2024-01-01' },
    { id: 2,  name: 'Fatima Hassan',         email: 'fatima@example.com',   phone: '098-765-4321', address: 'Tahrir Square, Alexandria',    date_of_birth: '1985-05-15', gender: 'Female', created_at: '2024-01-02' },
    { id: 3,  name: 'Mohamed Abdel Rahman',  email: 'mohamed@example.com',  phone: '555-123-4567', address: 'King Fahd Street, Riyadh',     date_of_birth: '1988-03-20', gender: 'Male',   created_at: '2024-01-03' },
    { id: 4,  name: 'Aisha Al-Sayed',        email: 'aisha@example.com',    phone: '777-888-9999', address: 'Corniche Road, Jeddah',        date_of_birth: '1992-07-10', gender: 'Female', created_at: '2024-01-04' },
    { id: 5,  name: 'Omar Khalil',           email: 'omar@example.com',     phone: '333-444-5555', address: 'Al-Masjid Street, Dubai',      date_of_birth: '1987-11-25', gender: 'Male',   created_at: '2024-01-05' },
    { id: 6,  name: 'Layla Ibrahim',         email: 'layla@example.com',    phone: '666-777-8888', address: 'Al-Hamra Street, Kuwait',      date_of_birth: '1991-04-12', gender: 'Female', created_at: '2024-01-06' },
    { id: 7,  name: 'Khalid Al-Rashid',      email: 'khalid@example.com',   phone: '444-555-6666', address: 'Al-Olaya District, Riyadh',    date_of_birth: '1983-09-15', gender: 'Male',   created_at: '2024-02-01' },
    { id: 8,  name: 'Sara Al-Mansouri',      email: 'sara@example.com',     phone: '222-333-4444', address: 'Jumeirah, Dubai',              date_of_birth: '1995-02-28', gender: 'Female', created_at: '2024-02-15' },
    { id: 9,  name: 'Youssef Ben Ali',       email: 'youssef@example.com',  phone: '111-222-3333', address: 'Habous District, Casablanca',  date_of_birth: '1980-06-10', gender: 'Male',   created_at: '2024-03-01' },
    { id: 10, name: 'Nadia Mostafa',         email: 'nadia@example.com',    phone: '888-999-0000', address: 'Zamalek, Cairo',               date_of_birth: '1993-12-05', gender: 'Female', created_at: '2024-03-10' },
    { id: 11, name: 'Hassan Al-Qasim',       email: 'hassan@example.com',   phone: '555-666-7777', address: 'Salmiya, Kuwait',              date_of_birth: '1978-04-22', gender: 'Male',   created_at: '2024-04-01' },
    { id: 12, name: 'Rania Farouk',          email: 'rania@example.com',    phone: '777-111-2222', address: 'Heliopolis, Cairo',            date_of_birth: '1990-08-18', gender: 'Female', created_at: '2024-04-15' },
    { id: 13, name: 'Ibrahim Al-Zahra',      email: 'ibrahim@example.com',  phone: '333-777-8888', address: 'Deira, Dubai',                 date_of_birth: '1986-01-30', gender: 'Male',   created_at: '2024-05-01' },
    { id: 14, name: 'Mariam Saleh',          email: 'mariam@example.com',   phone: '999-444-5555', address: 'Khalidiyah, Abu Dhabi',        date_of_birth: '1997-07-14', gender: 'Female', created_at: '2024-05-20' },
  ],
  sessions: [
    // Patient 1 – Ahmed Mohamed Ali (full treatment history)
    { id: 1,  patient_id: 1, date: '2024-01-15', session_date: '2024-01-15', time: '09:00', type: 'Initial Consultation',  status: 'Paid',    notes: 'First visit – comprehensive oral exam and X-ray review',          session_fee: 100,  created_at: '2024-01-15' },
    { id: 2,  patient_id: 1, date: '2024-02-05', session_date: '2024-02-05', time: '10:00', type: 'Dental Cleaning',       status: 'Paid',    notes: 'Full-mouth scaling and polishing',                               session_fee: 120,  created_at: '2024-02-05' },
    { id: 3,  patient_id: 1, date: '2024-02-20', session_date: '2024-02-20', time: '11:00', type: 'Cavity Filling',        status: 'Paid',    notes: 'Composite filling on lower right second molar (#47)',            session_fee: 180,  created_at: '2024-02-20' },
    { id: 4,  patient_id: 1, date: '2024-03-10', session_date: '2024-03-10', time: '09:30', type: 'Root Canal – Session 1',status: 'Paid',    notes: 'Pulpectomy on tooth #36; temporary filling placed',             session_fee: 300,  created_at: '2024-03-10' },
    { id: 5,  patient_id: 1, date: '2024-03-24', session_date: '2024-03-24', time: '09:30', type: 'Root Canal – Session 2',status: 'Paid',    notes: 'Canal shaping and obturation completed on tooth #36',           session_fee: 250,  created_at: '2024-03-24' },
    { id: 6,  patient_id: 1, date: '2024-04-15', session_date: '2024-04-15', time: '14:00', type: 'Crown Preparation',     status: 'Partial', notes: 'Tooth #36 prepared; impression taken; temporary crown fitted',  session_fee: 600,  created_at: '2024-04-15' },
    { id: 7,  patient_id: 1, date: today,        session_date: today,        time: '09:00', type: 'Crown Placement – Final',status: 'Unpaid',  notes: 'Permanent ceramic crown cemented on tooth #36',                 session_fee: 200,  created_at: today },
    // Patient 2 – Fatima Hassan
    { id: 8,  patient_id: 2, date: '2024-01-16', session_date: '2024-01-16', time: '14:30', type: 'Consultation',          status: 'Paid',    notes: 'First visit – dental check-up',                                 session_fee: 100,  created_at: '2024-01-16' },
    { id: 9,  patient_id: 2, date: '2024-03-20', session_date: '2024-03-20', time: '10:00', type: 'Tooth Extraction',      status: 'Paid',    notes: 'Surgical extraction of upper left wisdom tooth (#28)',          session_fee: 220,  created_at: '2024-03-20' },
    { id: 10, patient_id: 2, date: today,        session_date: today,        time: '11:00', type: 'Post-Op Follow-up',     status: 'Unpaid',  notes: 'Healing check after wisdom tooth extraction',                   session_fee:  80,  created_at: today },
    // Patient 3 – Mohamed Abdel Rahman
    { id: 11, patient_id: 3, date: '2024-01-17', session_date: '2024-01-17', time: '09:00', type: 'Emergency',             status: 'Paid',    notes: 'Emergency – acute toothache, abscess drained',                 session_fee: 250,  created_at: '2024-01-17' },
    { id: 12, patient_id: 3, date: '2024-04-10', session_date: '2024-04-10', time: '11:00', type: 'Multiple Fillings',     status: 'Unpaid',  notes: 'Composite fillings on teeth #14, #15, #24',                    session_fee: 320,  created_at: '2024-04-10' },
    // Patient 4 – Aisha Al-Sayed
    { id: 13, patient_id: 4, date: '2024-02-05', session_date: '2024-02-05', time: '16:00', type: 'Dental Cleaning',       status: 'Paid',    notes: 'Regular cleaning and fluoride treatment',                       session_fee: 120,  created_at: '2024-02-05' },
    // Patient 5 – Omar Khalil
    { id: 14, patient_id: 5, date: '2024-01-19', session_date: '2024-01-19', time: '11:30', type: 'Annual Check-up',       status: 'Paid',    notes: 'Annual dental check – no issues found',                        session_fee:  90,  created_at: '2024-01-19' },
    // Patient 6 – Layla Ibrahim
    { id: 15, patient_id: 6, date: '2024-01-20', session_date: '2024-01-20', time: '15:00', type: 'Follow-up',             status: 'Paid',    notes: 'Post-surgery follow-up',                                        session_fee:  80,  created_at: '2024-01-20' },
    // Patient 7 – Khalid Al-Rashid (today)
    { id: 16, patient_id: 7, date: today,        session_date: today,        time: '14:00', type: 'Consultation',          status: 'Unpaid',  notes: 'New patient – full exam and treatment plan discussion',         session_fee: 100,  created_at: today },
  ],
  payments: [
    { id: 1,  session_id: 1,  patient_id: 1, amount: 100.00, payment_method: 'Cash',      status: 'completed', created_at: '2024-01-15' },
    { id: 2,  session_id: 2,  patient_id: 1, amount: 120.00, payment_method: 'Card',      status: 'completed', created_at: '2024-02-05' },
    { id: 3,  session_id: 3,  patient_id: 1, amount: 180.00, payment_method: 'Card',      status: 'completed', created_at: '2024-02-20' },
    { id: 4,  session_id: 4,  patient_id: 1, amount: 300.00, payment_method: 'Insurance', status: 'completed', created_at: '2024-03-10' },
    { id: 5,  session_id: 5,  patient_id: 1, amount: 250.00, payment_method: 'Insurance', status: 'completed', created_at: '2024-03-24' },
    { id: 6,  session_id: 6,  patient_id: 1, amount: 300.00, payment_method: 'Card',      status: 'completed', created_at: '2024-04-15' },
    { id: 7,  session_id: 8,  patient_id: 2, amount: 100.00, payment_method: 'Cash',      status: 'completed', created_at: '2024-01-16' },
    { id: 8,  session_id: 9,  patient_id: 2, amount: 220.00, payment_method: 'Card',      status: 'completed', created_at: '2024-03-20' },
    { id: 9,  session_id: 11, patient_id: 3, amount: 250.00, payment_method: 'Cash',      status: 'completed', created_at: '2024-01-17' },
    { id: 10, session_id: 13, patient_id: 4, amount: 120.00, payment_method: 'Card',      status: 'completed', created_at: '2024-02-05' },
    { id: 11, session_id: 14, patient_id: 5, amount:  90.00, payment_method: 'Cash',      status: 'completed', created_at: '2024-01-19' },
    { id: 12, session_id: 15, patient_id: 6, amount:  80.00, payment_method: 'Insurance', status: 'completed', created_at: '2024-01-20' },
  ],
  medicines: [
    { id: 1, name: 'Paracetamol', description: 'Pain relief medication', price: 5.00, stock_quantity: 100, expiry_date: '2025-12-31', created_at: '2024-01-01' },
    { id: 2, name: 'Amoxicillin', description: 'Antibiotic', price: 15.00, stock_quantity: 50, expiry_date: '2025-06-30', created_at: '2024-01-01' },
    { id: 3, name: 'Ibuprofen', description: 'Anti-inflammatory', price: 8.00, stock_quantity: 75, expiry_date: '2025-09-15', created_at: '2024-01-01' },
    { id: 4, name: 'Vitamin D', description: 'Nutritional supplement', price: 12.00, stock_quantity: 60, expiry_date: '2025-11-20', created_at: '2024-01-01' },
    { id: 5, name: 'Aspirin', description: 'Blood thinner and pain relief', price: 3.50, stock_quantity: 200, expiry_date: '2025-08-10', created_at: '2024-01-01' },
    { id: 6, name: 'Omeprazole', description: 'Stomach acid reducer', price: 18.00, stock_quantity: 40, expiry_date: '2025-10-25', created_at: '2024-01-01' }
  ],
  appointments: [
    // Today's appointments
    { id: 1, patient_id: 1, date: today, time: '09:00', type: 'Crown Placement',  status: 'scheduled', notes: 'Final ceramic crown fitting – tooth #36', purpose: 'Crown Placement – Final' },
    { id: 2, patient_id: 2, date: today, time: '11:00', type: 'Post-Op Follow-up',status: 'scheduled', notes: 'Healing check after wisdom tooth extraction',   purpose: 'Post-Op Follow-up' },
    { id: 3, patient_id: 7, date: today, time: '14:00', type: 'Consultation',     status: 'scheduled', notes: 'New patient – full exam and treatment plan',    purpose: 'New Patient Consultation' },
    // Upcoming appointments
    { id: 4, patient_id: 3, date: '2026-06-15', time: '10:00', type: 'Filling',        status: 'scheduled', notes: 'Cavity filling follow-up',       purpose: 'Cavity Filling' },
    { id: 5, patient_id: 4, date: '2026-06-18', time: '14:30', type: 'Cleaning',       status: 'scheduled', notes: 'Regular dental cleaning',         purpose: 'Dental Cleaning' },
    { id: 6, patient_id: 5, date: '2026-06-20', time: '11:00', type: 'Check-up',       status: 'scheduled', notes: 'Annual dental check',             purpose: 'Annual Check-up' },
    { id: 7, patient_id: 6, date: '2026-06-22', time: '09:30', type: 'X-Ray',          status: 'scheduled', notes: 'Panoramic X-ray requested',       purpose: 'Dental X-Ray' },
    { id: 8, patient_id: 8, date: '2026-06-25', time: '15:00', type: 'Consultation',   status: 'scheduled', notes: 'New patient intake',              purpose: 'Initial Consultation' },
  ],
  users: [
    { id: 1, username: 'admin', email: 'admin@clinic.com', role: 'admin', created_at: '2024-01-01' },
    { id: 2, username: 'doctor', email: 'doctor@clinic.com', role: 'doctor', created_at: '2024-01-01' }
  ]
};

// Mock API functions with simulated delays
const mockApiCall = (data, delay = 300) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data });
    }, delay);
  });
};

const mockApiError = (message = 'Mock API Error', status = 500) => {
  return Promise.reject({
    response: { status, data: { message } }
  });
};

// Patients API
export const patientsAPI = {
  getAll: () => mockApiCall(mockData.patients),
  getById: (id) => mockApiCall(mockData.patients.find(p => p.id == id)),
  create: (data) => {
    const newPatient = { ...data, id: mockData.patients.length + 1, created_at: new Date().toISOString().split('T')[0] };
    mockData.patients.push(newPatient);
    return mockApiCall(newPatient);
  },
  update: (id, data) => {
    const index = mockData.patients.findIndex(p => p.id == id);
    if (index !== -1) {
      mockData.patients[index] = { ...mockData.patients[index], ...data };
      return mockApiCall(mockData.patients[index]);
    }
    return mockApiError('Patient not found', 404);
  },
  delete: (id) => {
    const index = mockData.patients.findIndex(p => p.id == id);
    if (index !== -1) {
      mockData.patients.splice(index, 1);
      return mockApiCall({ message: 'Patient deleted successfully' });
    }
    return mockApiError('Patient not found', 404);
  },
};

// Sessions API
export const sessionsAPI = {
  getAll: () => mockApiCall(mockData.sessions),
  getById: (id) => mockApiCall(mockData.sessions.find(s => s.id == id)),
  getByPatientId: (patientId) => mockApiCall(mockData.sessions.filter(s => s.patient_id == patientId)),
  create: (data) => {
    const newSession = { ...data, id: mockData.sessions.length + 1, created_at: new Date().toISOString().split('T')[0] };
    mockData.sessions.push(newSession);
    return mockApiCall(newSession);
  },
  update: (id, data) => {
    const index = mockData.sessions.findIndex(s => s.id == id);
    if (index !== -1) {
      mockData.sessions[index] = { ...mockData.sessions[index], ...data };
      return mockApiCall(mockData.sessions[index]);
    }
    return mockApiError('Session not found', 404);
  },
  delete: (id) => {
    const index = mockData.sessions.findIndex(s => s.id == id);
    if (index !== -1) {
      mockData.sessions.splice(index, 1);
      return mockApiCall({ message: 'Session deleted successfully' });
    }
    return mockApiError('Session not found', 404);
  },
};

// Payments API
export const paymentsAPI = {
  getAll: () => mockApiCall(mockData.payments),
  getBySessionId: (sessionId) => mockApiCall(mockData.payments.filter(p => p.session_id == sessionId)),
  getByPatientId: (patientId) => mockApiCall(mockData.payments.filter(p => p.patient_id == patientId)),
  create: (data) => {
    const newPayment = { ...data, id: mockData.payments.length + 1, created_at: new Date().toISOString().split('T')[0] };
    mockData.payments.push(newPayment);
    return mockApiCall(newPayment);
  },
  update: (id, data) => {
    const index = mockData.payments.findIndex(p => p.id == id);
    if (index !== -1) {
      mockData.payments[index] = { ...mockData.payments[index], ...data };
      return mockApiCall(mockData.payments[index]);
    }
    return mockApiError('Payment not found', 404);
  },
  delete: (id) => {
    const index = mockData.payments.findIndex(p => p.id == id);
    if (index !== -1) {
      mockData.payments.splice(index, 1);
      return mockApiCall({ message: 'Payment deleted successfully' });
    }
    return mockApiError('Payment not found', 404);
  },
};

// Medicines API
export const medicinesAPI = {
  getAll: () => mockApiCall(mockData.medicines),
  getById: (id) => mockApiCall(mockData.medicines.find(m => m.id == id)),
  create: (data) => {
    const newMedicine = { ...data, id: mockData.medicines.length + 1, created_at: new Date().toISOString().split('T')[0] };
    mockData.medicines.push(newMedicine);
    return mockApiCall(newMedicine);
  },
  update: (id, data) => {
    const index = mockData.medicines.findIndex(m => m.id == id);
    if (index !== -1) {
      mockData.medicines[index] = { ...mockData.medicines[index], ...data };
      return mockApiCall(mockData.medicines[index]);
    }
    return mockApiError('Medicine not found', 404);
  },
  delete: (id) => {
    const index = mockData.medicines.findIndex(m => m.id == id);
    if (index !== -1) {
      mockData.medicines.splice(index, 1);
      return mockApiCall({ message: 'Medicine deleted successfully' });
    }
    return mockApiError('Medicine not found', 404);
  },
  sell: (id, quantity) => {
    const medicine = mockData.medicines.find(m => m.id == id);
    if (medicine && medicine.stock_quantity >= quantity) {
      medicine.stock_quantity -= quantity;
      return mockApiCall({ message: 'Sale recorded successfully', medicine });
    }
    return mockApiError('Insufficient stock', 400);
  },
};

// Dashboard API
export const dashboardAPI = {
  getData: () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const todayAppointments = mockData.appointments
      .filter(a => a.date === todayStr)
      .map(a => {
        const patient = mockData.patients.find(p => p.id === a.patient_id);
        return { ...a, patient_name: patient?.name || 'Unknown', appointment_time: a.time };
      });
    const recentSessions = [...mockData.sessions]
      .sort((a, b) => new Date(b.session_date || b.date) - new Date(a.session_date || a.date))
      .slice(0, 6)
      .map(s => {
        const patient = mockData.patients.find(p => p.id === s.patient_id);
        return { ...s, patient_name: patient?.name || 'Unknown', session_date: s.session_date || s.date };
      });
    return mockApiCall({
      totalPatients: mockData.patients.length,
      totalSessions: mockData.sessions.length,
      todaySessions: mockData.sessions.filter(s => (s.session_date || s.date) === todayStr).length,
      todayAppointmentsCount: todayAppointments.length,
      todayAppointments,
      recentSessions,
    });
  },
};

// Daily Revenue API
export const dailyRevenueAPI = {
  getByDate: (date) => {
    const dayPayments = date
      ? mockData.payments.filter(p => p.created_at === date)
      : mockData.payments;
    const totalRevenue = dayPayments.reduce((sum, p) => sum + p.amount, 0);
    if (totalRevenue === 0) {
      return mockApiCall({ date, summary: null, payments: [] });
    }
    const sessionPayments   = dayPayments.filter(p =>  p.session_id);
    const medicinePayments  = dayPayments.filter(p => !p.session_id);
    return mockApiCall({
      date,
      summary: {
        total_revenue:          totalRevenue,
        session_fees:           sessionPayments.reduce((sum, p) => sum + p.amount, 0),
        session_count:          sessionPayments.length,
        medicine_sales:         medicinePayments.reduce((sum, p) => sum + p.amount, 0),
        medicine_transactions:  medicinePayments.length,
      },
      payments: dayPayments,
    });
  },
};

// Appointments API
export const appointmentsAPI = {
  getAll: () => mockApiCall(mockData.appointments),
  getById: (id) => mockApiCall(mockData.appointments.find(a => a.id == id)),
  getByDate: (date) => mockApiCall(mockData.appointments.filter(a => a.date === date)),
  create: (data) => {
    const newAppointment = { ...data, id: mockData.appointments.length + 1 };
    mockData.appointments.push(newAppointment);
    return mockApiCall(newAppointment);
  },
  update: (id, data) => {
    const index = mockData.appointments.findIndex(a => a.id == id);
    if (index !== -1) {
      mockData.appointments[index] = { ...mockData.appointments[index], ...data };
      return mockApiCall(mockData.appointments[index]);
    }
    return mockApiError('Appointment not found', 404);
  },
  delete: (id) => {
    const index = mockData.appointments.findIndex(a => a.id == id);
    if (index !== -1) {
      mockData.appointments.splice(index, 1);
      return mockApiCall({ message: 'Appointment deleted successfully' });
    }
    return mockApiError('Appointment not found', 404);
  },
};

// Authentication API
export const authAPI = {
  login: (credentials) => {
    if ((credentials.username === 'admin' && credentials.password === 'admin') || 
        (credentials.username === 'admin' && credentials.password === 'admin123') ||
        (credentials.username === 'pharmacy' && credentials.password === 'pharmacy123')) {
      const token = 'mock-jwt-token-' + Date.now();
      const user = { 
        id: 1, 
        username: credentials.username, 
        role: credentials.username === 'pharmacy' ? 'pharmacy' : 'admin' 
      };
      return mockApiCall({ 
        success: true, 
        token, 
        user,
        message: 'Login successful' 
      });
    }
    return mockApiError('Invalid credentials', 401);
  },
  register: (userData) => {
    const newUser = { ...userData, id: mockData.users.length + 1, created_at: new Date().toISOString().split('T')[0] };
    mockData.users.push(newUser);
    return mockApiCall({ 
      success: true, 
      user: newUser,
      message: 'Registration successful' 
    });
  },
  verify: () => {
    const token = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        return mockApiCall({ 
          success: true, 
          user: userData,
          message: 'Token verified' 
        });
      } catch (error) {
        return mockApiError('Invalid user data', 401);
      }
    }
    return mockApiError('Invalid token', 401);
  },
};

// Sales API
export const salesAPI = {
  getRecent: () => mockApiCall(mockData.payments.slice(-5)),
  getByDate: (date) => {
    const dayPayments = mockData.payments.filter(p => p.created_at === date);
    return mockApiCall(dayPayments);
  },
  recordSale: (sessionId) => {
    const session = mockData.sessions.find(s => s.id == sessionId);
    if (session) {
      const newPayment = {
        id: mockData.payments.length + 1,
        session_id: sessionId,
        patient_id: session.patient_id,
        amount: 200.00,
        payment_method: 'Cash',
        status: 'completed',
        created_at: new Date().toISOString().split('T')[0]
      };
      mockData.payments.push(newPayment);
      return mockApiCall(newPayment);
    }
    return mockApiError('Session not found', 404);
  },
};

// Users API
export const usersAPI = {
  getAll: () => mockApiCall(mockData.users),
  create: (data) => {
    const newUser = { ...data, id: mockData.users.length + 1, created_at: new Date().toISOString().split('T')[0] };
    mockData.users.push(newUser);
    return mockApiCall(newUser);
  },
  update: (id, data) => {
    const index = mockData.users.findIndex(u => u.id == id);
    if (index !== -1) {
      mockData.users[index] = { ...mockData.users[index], ...data };
      return mockApiCall(mockData.users[index]);
    }
    return mockApiError('User not found', 404);
  },
  delete: (id) => {
    const index = mockData.users.findIndex(u => u.id == id);
    if (index !== -1) {
      mockData.users.splice(index, 1);
      return mockApiCall({ message: 'User deleted successfully' });
    }
    return mockApiError('User not found', 404);
  },
};

export default { patientsAPI, sessionsAPI, paymentsAPI, medicinesAPI, dashboardAPI, dailyRevenueAPI, appointmentsAPI, authAPI, salesAPI, usersAPI };