import React from 'react'
import { Play, Pause, Settings, Trash2, Calendar } from 'lucide-react'
import { format } from 'date-fns'

const WorkflowCard = ({ workflow, variant = 'default', onEdit, onDelete, onToggle }) => {
  const isActive = variant === 'active'
  const isArchived = variant === 'archived'

  return (
    <div className={`card transition-all hover:shadow-lg ${
      isActive ? 'border-accent' : 
      isArchived ? 'border-gray-600 opacity-75' : 'border-gray-700'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-heading text-text mb-2">{workflow.name}</h3>
          <p className="text-sm text-gray-400 mb-4 line-clamp-2">
            {workflow.description}
          </p>
          
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>Created {format(new Date(workflow.createdAt), 'MMM d, yyyy')}</span>
            </div>
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${
              isActive ? 'bg-green-900 text-green-300' : 'bg-gray-700 text-gray-300'
            }`}>
              {isActive ? 'Active' : 'Inactive'}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <button
            onClick={() => onToggle(workflow.workflowId)}
            className={`p-2 rounded-md transition-colors ${
              isActive 
                ? 'text-green-400 hover:bg-green-900/20' 
                : 'text-gray-400 hover:bg-gray-700'
            }`}
            title={isActive ? 'Pause workflow' : 'Start workflow'}
          >
            {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          
          <button
            onClick={() => onEdit(workflow.workflowId)}
            className="p-2 text-gray-400 hover:text-accent hover:bg-gray-700 rounded-md transition-colors"
            title="Edit workflow"
          >
            <Settings className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => onDelete(workflow.workflowId)}
            className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-900/20 rounded-md transition-colors"
            title="Delete workflow"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default WorkflowCard