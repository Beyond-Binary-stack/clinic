import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useSidebar } from '../contexts/SidebarContext'

const Navbar = () => {
  const location = useLocation()
  const { user, logout, hasPermission } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const { sidebarCollapsed, toggleSidebar } = useSidebar()

  const isActive = (path) => {
    return location.pathname === path
  }

  const handleLogout = () => {
    logout()
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }


  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'bg-purple-600'
      case 'doctor': return 'bg-red-600'
      case 'pharmacy': return 'bg-green-600'
      default: return 'bg-gray-600'
    }
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return 'fas fa-user-shield'
      case 'doctor': return 'fas fa-user-md'
      case 'pharmacy': return 'fas fa-pills'
      default: return 'fas fa-user'
    }
  }

  const getActiveClasses = (isActive) => {
    return isActive 
      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg border-blue-300 transform scale-105' 
      : 'text-blue-100 hover:bg-blue-700 hover:text-white border-transparent hover:shadow-md hover:transform hover:scale-105'
  }

  return (
    <>
      {/* Mobile floating hamburger */}
      <button
        onClick={toggleMobileMenu}
        className="lg:hidden fixed top-4 left-4 z-50 h-10 w-10 bg-blue-900 text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-blue-800 transition-colors"
      >
        <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>


      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={toggleMobileMenu}>
          <div className="fixed left-0 top-0 h-full w-72 z-50 flex flex-col" style={{background:'linear-gradient(180deg,#0d1425 0%,#111827 60%,#0d1425 100%)',borderRight:'1px solid rgba(255,255,255,0.07)'}} onClick={(e) => e.stopPropagation()}>

            {/* Mobile Brand Header */}
            <div className="h-16 flex items-center justify-between px-4 flex-shrink-0 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/40">
                  <i className="fas fa-tooth text-white text-sm"></i>
                </div>
                <div>
                  <h1 className="text-white font-bold text-sm leading-tight">Universal Dental</h1>
                  <p className="text-slate-400 text-xs">Clinic Management</p>
                </div>
              </div>
              <button onClick={toggleMobileMenu} className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <i className="fas fa-times text-sm"></i>
              </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="flex-1 px-3 py-4 overflow-y-auto">
              <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest px-3 mb-3">Main Menu</p>

              {[{to:'/',icon:'fa-chart-line',label:'Dashboard',active:isActive('/'),color:'bg-blue-600',glow:'shadow-blue-500/40',ring:'border-blue-500/30 bg-blue-600/10'},
                {to:'/patients',icon:'fa-users',label:'Patients',active:isActive('/patients'),color:'bg-emerald-500',glow:'shadow-emerald-500/40',ring:'border-emerald-500/30 bg-emerald-500/10'},
                {to:'/appointments',icon:'fa-calendar-plus',label:'Appointments',active:isActive('/appointments'),color:'bg-violet-500',glow:'shadow-violet-500/40',ring:'border-violet-500/30 bg-violet-500/10'},
                {to:'/sessions',icon:'fa-stethoscope',label:'Sessions',active:isActive('/sessions'),color:'bg-amber-500',glow:'shadow-amber-500/40',ring:'border-amber-500/30 bg-amber-500/10'},
                {to:'/payments',icon:'fa-credit-card',label:'Payments',active:isActive('/payments'),color:'bg-cyan-500',glow:'shadow-cyan-500/40',ring:'border-cyan-500/30 bg-cyan-500/10'},
                {to:'/pharmacy',icon:'fa-pills',label:'Medicine',active:isActive('/pharmacy'),color:'bg-rose-500',glow:'shadow-rose-500/40',ring:'border-rose-500/30 bg-rose-500/10'},
              ].map(item => (
                <Link key={item.to} to={item.to} onClick={toggleMobileMenu}
                  className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 border transition-all duration-200 ${
                    item.active ? `${item.ring} text-white` : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}>
                  <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg transition-all ${
                    item.active ? `${item.color} ${item.glow}` : 'bg-slate-800 group-hover:bg-slate-700'
                  }`}>
                    <i className={`fas ${item.icon} text-white text-xs`}></i>
                  </div>
                  <span className="font-medium text-sm">{item.label}</span>
                </Link>
              ))}
            </div>

            {/* Mobile User */}
            <div className="px-3 py-4 border-t border-white/5">
              <div className="flex items-center gap-3 px-2 mb-3">
                <div className={`h-9 w-9 rounded-xl ${getRoleColor(user?.role)} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <i className={`${getRoleIcon(user?.role)} text-white text-sm`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{user?.full_name || user?.username}</p>
                  <p className="text-slate-400 text-xs capitalize">{user?.role}</p>
                </div>
              </div>
              <button onClick={() => { handleLogout(); toggleMobileMenu(); }}
                className="w-full flex items-center justify-center gap-2 text-xs font-medium text-slate-400 hover:text-white border border-transparent hover:border-red-500/30 hover:bg-red-600/20 rounded-xl py-2.5 transition-all duration-200">
                <i className="fas fa-sign-out-alt"></i>
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full z-40 hidden lg:flex flex-col transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}
        style={{ background: 'linear-gradient(180deg,#0d1425 0%,#111827 60%,#0d1425 100%)', borderRight: '1px solid rgba(255,255,255,0.07)' }}
      >
        {/* Brand Header */}
        <div className={`h-16 flex items-center flex-shrink-0 border-b border-white/5 ${sidebarCollapsed ? 'px-3 justify-center' : 'px-4'}`}>
          {sidebarCollapsed ? (
            <button onClick={toggleSidebar} title="Expand sidebar"
              className="h-9 w-9 rounded-xl bg-blue-600 hover:bg-blue-500 flex items-center justify-center transition-colors shadow-lg shadow-blue-600/30">
              <i className="fas fa-chevron-right text-white text-xs"></i>
            </button>
          ) : (
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/40 flex-shrink-0">
                  <i className="fas fa-tooth text-white text-sm"></i>
                </div>
                <div>
                  <h1 className="text-white font-bold text-sm leading-tight">Universal Dental</h1>
                  <p className="text-slate-400 text-xs">Clinic Management</p>
                </div>
              </div>
              <button onClick={toggleSidebar} title="Collapse sidebar"
                className="h-7 w-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-all flex-shrink-0">
                <i className="fas fa-chevron-left text-xs"></i>
              </button>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className={`flex-1 py-4 overflow-y-auto ${sidebarCollapsed ? 'px-2' : 'px-3'}`}>
          {!sidebarCollapsed && (
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest px-3 mb-3">Main Menu</p>
          )}

          {[
            { to: '/',            icon: 'fa-chart-line',    label: 'Dashboard',    active: isActive('/'),            color: 'bg-blue-600',    glow: 'shadow-blue-500/40',    ring: 'border-blue-500/30 bg-blue-600/10'    },
            { to: '/patients',    icon: 'fa-users',         label: 'Patients',     active: isActive('/patients'),    color: 'bg-emerald-500', glow: 'shadow-emerald-500/40', ring: 'border-emerald-500/30 bg-emerald-500/10' },
            { to: '/appointments',icon: 'fa-calendar-plus', label: 'Appointments', active: isActive('/appointments'),color: 'bg-violet-500',  glow: 'shadow-violet-500/40',  ring: 'border-violet-500/30 bg-violet-500/10'  },
            { to: '/sessions',    icon: 'fa-stethoscope',   label: 'Sessions',     active: isActive('/sessions'),    color: 'bg-amber-500',   glow: 'shadow-amber-500/40',   ring: 'border-amber-500/30 bg-amber-500/10'   },
            { to: '/payments',    icon: 'fa-credit-card',   label: 'Payments',     active: isActive('/payments'),    color: 'bg-cyan-500',    glow: 'shadow-cyan-500/40',    ring: 'border-cyan-500/30 bg-cyan-500/10'    },
            { to: '/pharmacy',    icon: 'fa-pills',         label: 'Medicine',     active: isActive('/pharmacy'),    color: 'bg-rose-500',    glow: 'shadow-rose-500/40',    ring: 'border-rose-500/30 bg-rose-500/10'    },
          ].map(item => (
            <Link key={item.to} to={item.to} title={sidebarCollapsed ? item.label : ''}
              className={`group flex items-center rounded-xl mb-1 border transition-all duration-200 ${
                item.active
                  ? `${item.ring} text-white`
                  : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200'
              } ${sidebarCollapsed ? 'px-3 py-3 justify-center' : 'px-3 py-2.5 gap-3'}`}
            >
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg transition-all ${
                item.active ? `${item.color} ${item.glow}` : 'bg-slate-800 group-hover:bg-slate-700'
              }`}>
                <i className={`fas ${item.icon} text-white text-xs`}></i>
              </div>
              {!sidebarCollapsed && <span className="font-medium text-sm">{item.label}</span>}
            </Link>
          ))}
        </div>

        {/* User Card – Bottom */}
        <div className={`border-t border-white/5 ${sidebarCollapsed ? 'px-2 py-4' : 'px-3 py-4'}`}>
          {!sidebarCollapsed ? (
            <div className="flex items-center gap-3 px-2 mb-3">
              <div className={`h-9 w-9 rounded-xl ${getRoleColor(user?.role)} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                <i className={`${getRoleIcon(user?.role)} text-white text-sm`}></i>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold truncate">{user?.full_name || user?.username}</p>
                <p className="text-slate-400 text-xs capitalize">{user?.role}</p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center mb-3">
              <div className={`h-9 w-9 rounded-xl ${getRoleColor(user?.role)} flex items-center justify-center shadow-lg`}>
                <i className={`${getRoleIcon(user?.role)} text-white text-sm`}></i>
              </div>
            </div>
          )}
          <button onClick={handleLogout} title={sidebarCollapsed ? 'Sign Out' : ''}
            className={`w-full flex items-center justify-center gap-2 text-xs font-medium text-slate-400 hover:text-white border border-transparent hover:border-red-500/30 hover:bg-red-600/20 rounded-xl py-2.5 transition-all duration-200 ${sidebarCollapsed ? '' : ''}`}>
            <i className="fas fa-sign-out-alt"></i>
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </div>
    </>
  )
}

export default Navbar