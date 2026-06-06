# Clinic Management System

A comprehensive clinic management system built with React frontend and PHP/MySQL backend, featuring patient management, session tracking, payment processing, and real-time dashboard analytics.

## Features

### 🔹 Authentication & User Management
- Secure login system with JWT tokens
- Simple role-based access control (Clinic, Pharmacy)
- Two dedicated users can work simultaneously
- Session management with automatic token refresh
- Protected routes and API endpoints

### 🔹 Patient Management
- Add, edit, and delete patient records
- Complete patient profiles with contact information
- Patient search and filtering capabilities

### 🔹 Appointment Management
- Schedule and manage patient appointments
- Doctor assignment and time slot management
- Appointment status tracking (Scheduled, Completed, Cancelled, No Show)
- Daily appointment calendar view
- Patient appointment history

### 🔹 Session Management
- Create and manage medical sessions
- Add medicines to sessions with automatic price calculation
- Calculate total fees (session fee + medicines)
- Edit sessions before payment confirmation

### 🔹 Pharmacy Management
- Complete medicine inventory management
- Stock level tracking with low stock alerts
- Medicine pricing and unit management
- Stock value calculations
- Medicine database with descriptions

### 🔹 Payment Processing
- Process full or partial payments
- Multiple payment methods (Cash, Card, Online)
- Automatic stock updates when payments are confirmed
- Payment history tracking

### 🔹 Patient Profiles
- Comprehensive patient session history
- Payment status tracking
- Medicine prescriptions per session
- Financial summary (total fees, paid, remaining)

### 🔹 Dashboard Analytics
- Real-time statistics and metrics
- Today's appointments and sessions overview
- Revenue tracking and monthly charts
- Low stock medicine alerts
- Live data updates every 30 seconds

## Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Toastify** - User notifications
- **Font Awesome** - Icons
- **CSS3** - Styling with responsive design

### Backend
- **PHP 7.4+** - Server-side scripting
- **MySQL** - Database management
- **PDO** - Database abstraction layer
- **RESTful API** - Clean API architecture

## Installation & Setup

### Prerequisites
- XAMPP (Apache, MySQL, PHP)
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. **Start XAMPP Services**
   - Start Apache and MySQL services in XAMPP Control Panel

2. **Database Setup**
   ```sql
   -- Import the database schema
   mysql -u root -p < database/schema.sql
   ```
   Or manually import `database/schema.sql` through phpMyAdmin
   
   **If you already have an existing database**, run the authentication setup:
   ```sql
   mysql -u root -p < database/add_auth.sql
   ```

3. **Configure Database Connection**
   - Update database credentials in `backend/config/database.php` if needed
   - Default settings work with XAMPP:
     - Host: localhost
     - Database: clinic_management
     - Username: root
     - Password: (empty)

4. **Test Backend API**
   - Visit: `http://localhost/clinic/backend/api/patients.php`
   - Should return JSON data or empty array

### Frontend Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Access Application**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost/clinic/backend/api/`

## Authentication & Login

The system includes a secure authentication system with role-based access control.

### Demo Accounts
- **Clinic**: `clinic` / `password123` - Access to patients, appointments, sessions, and payments
- **Pharmacy**: `pharmacy` / `password123` - Access to pharmacy management and medicine inventory

### Role Permissions
- **Clinic User**: Can manage patients, appointments, medical sessions, and process payments
- **Pharmacy User**: Can manage medicine inventory, stock levels, and pricing

### Dual User Support
- Both clinic and pharmacy users can work simultaneously
- Each user session is independent and secure
- Real-time updates are maintained across both logged-in users

## Project Structure

```
clinic/
├── backend/
│   ├── api/
│   │   ├── patients.php      # Patient CRUD operations
│   │   ├── sessions.php      # Session management
│   │   ├── payments.php      # Payment processing
│   │   ├── medicines.php     # Medicine management
│   │   └── dashboard.php     # Dashboard statistics
│   └── config/
│       └── database.php      # Database connection
├── database/
│   └── schema.sql           # Database schema and sample data
├── public/
│   ├── index.html           # HTML template
│   └── vite.svg             # Vite icon
├── src/
│   ├── components/
│   │   ├── Dashboard.js     # Main dashboard
│   │   ├── PatientManagement.js
│   │   ├── SessionManagement.js
│   │   ├── PaymentManagement.js
│   │   ├── PatientProfile.js
│   │   └── Navbar.js
│   ├── services/
│   │   └── api.js           # API service layer
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── vite.config.js           # Vite configuration
├── .eslintrc.cjs            # ESLint configuration
├── package.json
└── README.md
```

## API Endpoints

### Patients
- `GET /api/patients.php` - Get all patients
- `GET /api/patients.php?id={id}` - Get patient by ID
- `POST /api/patients.php` - Create new patient
- `PUT /api/patients.php?id={id}` - Update patient
- `DELETE /api/patients.php?id={id}` - Delete patient

### Sessions
- `GET /api/sessions.php` - Get all sessions
- `GET /api/sessions.php?patient_id={id}` - Get sessions by patient
- `POST /api/sessions.php` - Create new session
- `PUT /api/sessions.php?id={id}` - Update session
- `DELETE /api/sessions.php?id={id}` - Delete session

### Payments
- `GET /api/payments.php` - Get all payments
- `POST /api/payments.php` - Process payment
- `DELETE /api/payments.php?id={id}` - Delete payment

### Medicines
- `GET /api/medicines.php` - Get all medicines
- `POST /api/medicines.php` - Add new medicine
- `PUT /api/medicines.php?id={id}` - Update medicine
- `DELETE /api/medicines.php?id={id}` - Delete medicine

### Dashboard
- `GET /api/dashboard.php` - Get dashboard statistics

### Authentication
- `POST /api/auth.php` - Login (action: 'login')
- `GET /api/auth.php?action=verify` - Verify token

## Usage Guide

### 0. Login
1. Open the application in your browser
2. Use one of the two demo accounts to log in:
   - **Clinic**: For managing patients, appointments, sessions, and payments
   - **Pharmacy**: For managing medicine inventory
3. The system will remember your session until you logout
4. Both users can work simultaneously in different browser tabs/windows

### 1. Patient Management
1. Navigate to "Patients" section
2. Click "Add New Patient" to create patient records
3. Fill in patient information and save
4. Use edit/delete buttons to manage existing patients

### 2. Session Management
1. Go to "Sessions" section
2. Click "Add New Session"
3. Select patient and set session date
4. Add session fee and optional medicines
5. System automatically calculates total fee
6. Save session (no payment processed yet)

### 3. Payment Processing
1. Visit "Payments" section
2. View all unpaid sessions
3. Click "Pay" button for any session
4. Enter payment amount and method
5. Confirm payment to update:
   - Session payment status
   - Medicine stock levels
   - Patient financial records

### 4. Patient Profiles
1. Click on any patient name to view profile
2. See complete session history
3. View payment status and remaining balances
4. Access quick actions for new sessions/payments

### 5. Dashboard Monitoring
1. Main dashboard shows real-time statistics
2. Monitor today's appointments
3. Track revenue and pharmacy sales
4. Get alerts for low stock medicines
5. View monthly revenue trends

## Key Features Implementation

### Real-time Updates
- Dashboard refreshes every 30 seconds
- Live statistics without page reload
- Instant updates after data changes

### Payment Flow
1. **Session Creation** → No payment, no stock update
2. **Payment Processing** → Updates payment status and stock
3. **Stock Management** → Only updates when payment confirmed
4. **Status Tracking** → Unpaid/Partial/Paid status management

### Data Integrity
- Transaction-based operations
- Rollback on errors
- Consistent data across all modules
- Foreign key constraints

## Troubleshooting

### Common Issues

1. **API Connection Errors**
   - Check XAMPP services are running
   - Verify database connection in `database.php`
   - Ensure correct file paths

2. **CORS Issues**
   - Backend includes CORS headers
   - Check browser console for errors
   - Verify API endpoint URLs

3. **Database Errors**
   - Import schema.sql completely
   - Check MySQL service status
   - Verify database credentials

4. **React Build Issues**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility
   - Verify all dependencies in package.json

### Development Tips

- Use browser developer tools for debugging
- Check network tab for API calls
- Monitor console for JavaScript errors
- Use React DevTools extension

## Contributing

1. Fork the repository
2. Create feature branch
3. Make changes and test thoroughly
4. Submit pull request with description

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
1. Check troubleshooting section
2. Review API documentation
3. Check browser console for errors
4. Verify database connectivity

---

**Built with ❤️ for efficient clinic management**
