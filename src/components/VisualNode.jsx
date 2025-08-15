import React from 'react'
import { Handle, Position } from 'react-flow-renderer'
import { 
  Play, 
  Database, 
  MessageSquare, 
  Settings,
  FileInput,
  FileOutput,
  Zap
} from 'lucide-react'

const getNodeIcon = (variant) => {
  switch (variant) {
    case 'input':
      return FileInput
    case 'output':
      return FileOutput
    case 'processing':
      return Settings
    case 'apiCall':
      return Zap
    default:
      return Play
  }
}

const getNodeColor = (variant) => {
  switch (variant) {
    case 'input':
      return 'border-blue-500 bg-blue-900/20'
    case 'output':
      return 'border-green-500 bg-green-900/20'
    case 'processing':
      return 'border-purple-500 bg-purple-900/20'
    case 'apiCall':
      return 'border-accent bg-accent/20'
    default:
      return 'border-gray-500 bg-gray-900/20'
  }
}

const VisualNode = ({ data, variant = 'processing' }) => {
  const Icon = getNodeIcon(variant)
  const colorClass = getNodeColor(variant)

  return (
    <div className={`px-4 py-3 rounded-lg border-2 ${colorClass} min-w-[200px] bg-surface`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      
      <div className="flex items-center space-x-2 mb-2">
        <Icon className="w-4 h-4" />
        <span className="font-medium text-sm text-text">{data.label}</span>
      </div>
      
      {data.description && (
        <p className="text-xs text-gray-400 mb-2">{data.description}</p>
      )}
      
      {data.parameters && (
        <div className="space-y-1">
          {Object.entries(data.parameters).map(([key, value]) => (
            <div key={key} className="text-xs">
              <span className="text-gray-500">{key}:</span>
              <span className="text-gray-300 ml-1">{value}</span>
            </div>
          ))}
        </div>
      )}
      
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  )
}

export default VisualNode