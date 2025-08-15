import React from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { 
  LayoutDashboard, 
  Workflow, 
  BarChart3, 
  FileOutput, 
  Library, 
  Settings, 
  LogOut,
  Mic,
  User
} from 'lucide-react'

const AppShell = () => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  const navigation = [
    { name: 'Dashboard', href: '/app', icon: LayoutDashboard },
    { name: 'Workflow Editor', href: '/app/workflow', icon: Workflow },
    { name: 'Performance', href: '/app/performance', icon: BarChart3 },
    { name: 'Outputs', href: '/app/outputs', icon: FileOutput },
    { name: 'Templates', href: '/app/templates', icon: Library },
    { name: 'Settings', href: '/app/settings', icon: Settings },
  ]

  if (!user) {
    navigate('/')
    return null
  }

  return (
    <div className="flex h-screen bg-bg">
      {/* Sidebar */}
      <div className="w-64 bg-surface border-r border-gray-700">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gray-700">
            <div className="flex items-center space-x-2">
              <Mic className="w-8 h-8 text-accent" />
              <h1 className="text-xl font-bold text-text">FlowForge AI</h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <li key={item.name}>
                    <button
                      onClick={() => navigate(item.href)}
                      className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      }`}
                    >
                      <item.icon className="w-5 h-5 mr-3" />
                      {item.name}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text truncate">
                  {user?.email}
                </p>
                <p className="text-xs text-gray-400">Free Plan</p>
              </div>
              <button
                onClick={handleSignOut}
                className="p-1 text-gray-400 hover:text-white"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppShell