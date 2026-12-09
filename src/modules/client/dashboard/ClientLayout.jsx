import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../../core/context/AuthContext'
import { useDemo } from '../../../core/demo/useDemo'
import Sidebar from '../../../shared/components/organisms/Sidebar'
import ChatBot from '../../../shared/components/organisms/ChatBot/ChatBot'
import NotificationDrawer from '../../../shared/components/organisms/NotificationDrawer'
import { LayoutDashboard, Activity, Calendar, FileText, CreditCard } from 'lucide-react'
import './client_dashboard.css'
import '../../advocate/dashboard/advocate_dashboard.css'

const navItems = [
  { label: 'Dashboard', id: 'client-dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'My Cases', id: 'client-cases', icon: <Activity size={18} /> },
  { label: 'Consultations', id: 'client-consultations', icon: <Calendar size={18} /> },
  { label: 'Documents', id: 'client-documents', icon: <FileText size={18} /> },
  { label: 'Payments', id: 'client-payments', icon: <CreditCard size={18} /> }
]

export default function ClientLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const { isDemoMode } = useDemo()
  const navigate = useNavigate()
  const location = useLocation()

  const activeId = location.pathname.split('/')[1] || 'client-dashboard'

  const handleNavClick = (id) => {
    setSidebarOpen(false)
    navigate(`/${id}`)
  }

  return (
    <div className="client-dashboard-shell">
      <Sidebar 
        brandSub={isDemoMode ? 'Client Portal (Demo)' : 'Client Portal'}
        user={user}
        navItems={navItems}
        onNavClick={handleNavClick}
        onLogout={logout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeId={activeId}
      />
      
      <main className="client-main">
        <Outlet context={{ setSidebarOpen, sidebarOpen }} />
      </main>

      {/* Smart Chatbot — floating widget on every client page */}
      <ChatBot />

      <NotificationDrawer />
    </div>
  )
}
