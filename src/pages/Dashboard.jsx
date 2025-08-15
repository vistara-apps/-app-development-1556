import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, TrendingUp, Activity, Clock, Zap } from 'lucide-react'
import WorkflowCard from '../components/WorkflowCard'
import VoiceRecorder from '../components/VoiceRecorder'
import { generateWorkflowFromText } from '../lib/openai'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const [workflows, setWorkflows] = useState([])
  const [stats, setStats] = useState({
    totalWorkflows: 0,
    activeWorkflows: 0,
    totalRuns: 0,
    successRate: 0,
  })
  const navigate = useNavigate()

  // Mock data for demonstration
  useEffect(() => {
    setWorkflows([
      {
        workflowId: '1',
        name: 'Email Summarizer',
        description: 'Automatically summarize important emails and send digest',
        createdAt: '2024-01-15T10:00:00Z',
        isActive: true,
      },
      {
        workflowId: '2',
        name: 'Social Media Monitor',
        description: 'Monitor mentions and respond to customer inquiries',
        createdAt: '2024-01-10T14:30:00Z',
        isActive: false,
      },
    ])

    setStats({
      totalWorkflows: 2,
      activeWorkflows: 1,
      totalRuns: 156,
      successRate: 94.2,
    })
  }, [])

  const handleCreateWorkflow = () => {
    navigate('/app/workflow')
  }

  const handleVoiceTranscription = async (transcription) => {
    try {
      toast.loading('Creating workflow from voice input...')
      const workflowConfig = await generateWorkflowFromText(transcription)
      
      // Navigate to workflow editor with the generated config
      navigate('/app/workflow', { 
        state: { 
          voiceInput: transcription,
          generatedConfig: workflowConfig 
        } 
      })
      
      toast.dismiss()
      toast.success('Workflow created from voice input!')
    } catch (error) {
      toast.dismiss()
      toast.error('Failed to create workflow from voice input')
    }
  }

  const handleEditWorkflow = (workflowId) => {
    navigate(`/app/workflow/${workflowId}`)
  }

  const handleDeleteWorkflow = (workflowId) => {
    setWorkflows(prev => prev.filter(w => w.workflowId !== workflowId))
    toast.success('Workflow deleted successfully')
  }

  const handleToggleWorkflow = (workflowId) => {
    setWorkflows(prev => prev.map(w => 
      w.workflowId === workflowId 
        ? { ...w, isActive: !w.isActive }
        : w
    ))
    toast.success('Workflow status updated')
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back! Here's what's happening with your AI agents.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Workflows</p>
              <p className="text-2xl font-bold text-text">{stats.totalWorkflows}</p>
            </div>
            <Zap className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Active Workflows</p>
              <p className="text-2xl font-bold text-text">{stats.activeWorkflows}</p>
            </div>
            <Activity className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Runs</p>
              <p className="text-2xl font-bold text-text">{stats.totalRuns}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Success Rate</p>
              <p className="text-2xl font-bold text-text">{stats.successRate}%</p>
            </div>
            <Clock className="w-8 h-8 text-purple-400" />
          </div>
        </div>
      </div>

      {/* Create Workflow Section */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold text-text mb-4">Create New Workflow</h2>
        <p className="text-gray-400 mb-6">
          Start by describing your workflow in natural language, or use our visual editor.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <VoiceRecorder
            onTranscription={handleVoiceTranscription}
            className="flex-1"
          />
          
          <div className="text-gray-400 flex items-center">or</div>
          
          <button
            onClick={handleCreateWorkflow}
            className="btn-secondary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Visual Editor</span>
          </button>
        </div>
      </div>

      {/* Recent Workflows */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text">Your Workflows</h2>
          <button
            onClick={() => navigate('/app/workflow')}
            className="text-accent hover:text-accent/80 transition-colors"
          >
            View All
          </button>
        </div>

        {workflows.length === 0 ? (
          <div className="card text-center py-12">
            <Zap className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text mb-2">No workflows yet</h3>
            <p className="text-gray-400 mb-6">
              Create your first AI workflow to get started.
            </p>
            <button
              onClick={handleCreateWorkflow}
              className="btn-primary"
            >
              Create First Workflow
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {workflows.map((workflow) => (
              <WorkflowCard
                key={workflow.workflowId}
                workflow={workflow}
                variant={workflow.isActive ? 'active' : 'default'}
                onEdit={handleEditWorkflow}
                onDelete={handleDeleteWorkflow}
                onToggle={handleToggleWorkflow}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard