import React, { useState, useEffect } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import ReactFlow, { 
  addEdge, 
  applyNodeChanges, 
  applyEdgeChanges,
  Background,
  Controls,
  MiniMap
} from 'react-flow-renderer'
import { Save, Play, Plus, Mic } from 'lucide-react'
import VisualNode from '../components/VisualNode'
import VoiceRecorder from '../components/VoiceRecorder'
import { generateWorkflowFromText } from '../lib/openai'
import toast from 'react-hot-toast'

const nodeTypes = {
  custom: VisualNode,
}

const WorkflowEditor = () => {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  
  const [nodes, setNodes] = useState([])
  const [edges, setEdges] = useState([])
  const [workflowName, setWorkflowName] = useState('')
  const [workflowDescription, setWorkflowDescription] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    // Check if we have voice-generated config from location state
    if (location.state?.generatedConfig) {
      const config = location.state.generatedConfig
      setWorkflowName(config.name || 'Voice-Generated Workflow')
      setWorkflowDescription(config.description || location.state.voiceInput || '')
      setNodes(config.nodes || getDefaultNodes())
      setEdges(config.edges || [])
    } else if (id) {
      // Load existing workflow
      loadWorkflow(id)
    } else {
      // New workflow with default nodes
      setNodes(getDefaultNodes())
      setEdges([])
    }
  }, [id, location.state])

  const getDefaultNodes = () => [
    {
      id: '1',
      type: 'custom',
      position: { x: 100, y: 100 },
      data: {
        label: 'Input',
        description: 'Start of the workflow',
        variant: 'input',
      },
    },
    {
      id: '2',
      type: 'custom',
      position: { x: 300, y: 200 },
      data: {
        label: 'Process',
        description: 'Main processing step',
        variant: 'processing',
        parameters: {
          action: 'Transform data',
        },
      },
    },
    {
      id: '3',
      type: 'custom',
      position: { x: 500, y: 100 },
      data: {
        label: 'Output',
        description: 'End of the workflow',
        variant: 'output',
      },
    },
  ]

  const loadWorkflow = async (workflowId) => {
    // Mock loading existing workflow
    setWorkflowName('Email Summarizer')
    setWorkflowDescription('Automatically summarize important emails')
    setNodes(getDefaultNodes())
    setEdges([
      { id: 'e1-2', source: '1', target: '2' },
      { id: 'e2-3', source: '2', target: '3' },
    ])
  }

  const onNodesChange = (changes) => {
    setNodes((nds) => applyNodeChanges(changes, nds))
  }

  const onEdgesChange = (changes) => {
    setEdges((eds) => applyEdgeChanges(changes, eds))
  }

  const onConnect = (connection) => {
    setEdges((eds) => addEdge(connection, eds))
  }

  const addNewNode = (variant = 'processing') => {
    const newNode = {
      id: `${nodes.length + 1}`,
      type: 'custom',
      position: { x: Math.random() * 400 + 200, y: Math.random() * 400 + 200 },
      data: {
        label: `New ${variant}`,
        description: `A new ${variant} node`,
        variant,
      },
    }
    setNodes((nds) => [...nds, newNode])
  }

  const handleSave = async () => {
    if (!workflowName.trim()) {
      toast.error('Please enter a workflow name')
      return
    }

    setSaving(true)
    try {
      // Mock save operation
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success('Workflow saved successfully!')
      if (!id) {
        navigate('/app')
      }
    } catch (error) {
      toast.error('Failed to save workflow')
    } finally {
      setSaving(false)
    }
  }

  const handleVoiceInput = async (transcription) => {
    try {
      toast.loading('Updating workflow from voice input...')
      const config = await generateWorkflowFromText(transcription)
      
      if (config.nodes) {
        setNodes(config.nodes)
      }
      if (config.edges) {
        setEdges(config.edges)
      }
      if (config.name) {
        setWorkflowName(config.name)
      }
      if (config.description) {
        setWorkflowDescription(config.description)
      }
      
      toast.dismiss()
      toast.success('Workflow updated from voice input!')
    } catch (error) {
      toast.dismiss()
      toast.error('Failed to update workflow from voice')
    }
  }

  const runWorkflow = () => {
    toast.success('Workflow execution started!')
    // Mock workflow execution
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="bg-surface border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1 max-w-md">
            <input
              type="text"
              placeholder="Workflow Name"
              value={workflowName}
              onChange={(e) => setWorkflowName(e.target.value)}
              className="input w-full mb-2"
            />
            <input
              type="text"
              placeholder="Description"
              value={workflowDescription}
              onChange={(e) => setWorkflowDescription(e.target.value)}
              className="input w-full text-sm"
            />
          </div>

          <div className="flex items-center space-x-4">
            <VoiceRecorder
              onTranscription={handleVoiceInput}
              className="hidden sm:flex"
            />
            
            <button
              onClick={runWorkflow}
              className="btn-secondary flex items-center space-x-2"
            >
              <Play className="w-4 h-4" />
              <span>Test Run</span>
            </button>
            
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-surface border-b border-gray-700 p-3">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => addNewNode('input')}
            className="px-3 py-1 text-sm bg-blue-900/20 text-blue-300 border border-blue-500 rounded hover:bg-blue-900/30 transition-colors"
          >
            + Input
          </button>
          <button
            onClick={() => addNewNode('processing')}
            className="px-3 py-1 text-sm bg-purple-900/20 text-purple-300 border border-purple-500 rounded hover:bg-purple-900/30 transition-colors"
          >
            + Process
          </button>
          <button
            onClick={() => addNewNode('apiCall')}
            className="px-3 py-1 text-sm bg-accent/20 text-accent border border-accent rounded hover:bg-accent/30 transition-colors"
          >
            + API Call
          </button>
          <button
            onClick={() => addNewNode('output')}
            className="px-3 py-1 text-sm bg-green-900/20 text-green-300 border border-green-500 rounded hover:bg-green-900/30 transition-colors"
          >
            + Output
          </button>
        </div>
      </div>

      {/* Flow Editor */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="bg-bg"
        >
          <Background color="#374151" gap={20} />
          <Controls className="bg-surface border-gray-700" />
          <MiniMap 
            className="bg-surface border border-gray-700"
            nodeColor="#4B5563"
            maskColor="rgba(0, 0, 0, 0.2)"
          />
        </ReactFlow>
      </div>

      {/* Mobile Voice Recorder */}
      <div className="sm:hidden bg-surface border-t border-gray-700 p-4">
        <VoiceRecorder
          onTranscription={handleVoiceInput}
          className="w-full justify-center"
        />
      </div>
    </div>
  )
}

export default WorkflowEditor