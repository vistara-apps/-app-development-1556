import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import AppShell from './components/AppShell'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import WorkflowEditor from './pages/WorkflowEditor'
import PerformanceDashboard from './pages/PerformanceDashboard'
import OutputManagement from './pages/OutputManagement'
import TemplateLibrary from './pages/TemplateLibrary'
import Settings from './pages/Settings'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<AppShell />}>
          <Route index element={<Dashboard />} />
          <Route path="workflow/:id?" element={<WorkflowEditor />} />
          <Route path="performance" element={<PerformanceDashboard />} />
          <Route path="outputs" element={<OutputManagement />} />
          <Route path="templates" element={<TemplateLibrary />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App