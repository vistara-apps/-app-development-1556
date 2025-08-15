import React, { useState, useEffect } from 'react'
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Archive, 
  Trash2,
  Calendar,
  Tag,
  FileText,
  ExternalLink
} from 'lucide-react'
import { format } from 'date-fns'

const OutputManagement = () => {
  const [outputs, setOutputs] = useState([])
  const [filteredOutputs, setFilteredOutputs] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterWorkflow, setFilterWorkflow] = useState('all')
  const [selectedOutputs, setSelectedOutputs] = useState(new Set())

  useEffect(() => {
    // Mock data for demonstration
    const mockOutputs = [
      {
        id: '1',
        workflowId: '1',
        workflowName: 'Email Summarizer',
        title: 'Daily Email Summary - Jan 21',
        content: 'Summary of 15 important emails received today...',
        type: 'text',
        status: 'completed',
        createdAt: '2024-01-21T14:30:00Z',
        size: '2.3 KB',
        tags: ['email', 'summary', 'daily'],
      },
      {
        id: '2',
        workflowId: '2',
        workflowName: 'Social Media Monitor',
        title: 'Brand Mentions Report',
        content: 'Found 23 new mentions across social platforms...',
        type: 'report',
        status: 'completed',
        createdAt: '2024-01-21T12:15:00Z',
        size: '5.7 KB',
        tags: ['social', 'mentions', 'monitoring'],
      },
      {
        id: '3',
        workflowId: '3',
        workflowName: 'Content Generator',
        title: 'Blog Post Draft: AI Trends 2024',
        content: 'The landscape of artificial intelligence continues to evolve...',
        type: 'document',
        status: 'processing',
        createdAt: '2024-01-21T10:45:00Z',
        size: '12.1 KB',
        tags: ['blog', 'ai', 'trends'],
      },
      {
        id: '4',
        workflowId: '1',
        workflowName: 'Email Summarizer',
        title: 'Weekly Email Digest',
        content: 'This week you received 127 emails...',
        type: 'text',
        status: 'failed',
        createdAt: '2024-01-20T18:20:00Z',
        size: '1.8 KB',
        tags: ['email', 'weekly', 'digest'],
      },
    ]

    setOutputs(mockOutputs)
    setFilteredOutputs(mockOutputs)
  }, [])

  useEffect(() => {
    let filtered = outputs

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(output =>
        output.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        output.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        output.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(output => output.status === filterStatus)
    }

    // Apply workflow filter
    if (filterWorkflow !== 'all') {
      filtered = filtered.filter(output => output.workflowId === filterWorkflow)
    }

    setFilteredOutputs(filtered)
  }, [outputs, searchTerm, filterStatus, filterWorkflow])

  const workflows = [
    { id: 'all', name: 'All Workflows' },
    { id: '1', name: 'Email Summarizer' },
    { id: '2', name: 'Social Media Monitor' },
    { id: '3', name: 'Content Generator' },
  ]

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'completed', label: 'Completed' },
    { value: 'processing', label: 'Processing' },
    { value: 'failed', label: 'Failed' },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-400 bg-green-900/20'
      case 'processing':
        return 'text-blue-400 bg-blue-900/20'
      case 'failed':
        return 'text-red-400 bg-red-900/20'
      default:
        return 'text-gray-400 bg-gray-900/20'
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'document':
        return FileText
      case 'report':
        return FileText
      default:
        return FileText
    }
  }

  const handleSelectOutput = (outputId) => {
    const newSelected = new Set(selectedOutputs)
    if (newSelected.has(outputId)) {
      newSelected.delete(outputId)
    } else {
      newSelected.add(outputId)
    }
    setSelectedOutputs(newSelected)
  }

  const handleSelectAll = () => {
    if (selectedOutputs.size === filteredOutputs.length) {
      setSelectedOutputs(new Set())
    } else {
      setSelectedOutputs(new Set(filteredOutputs.map(output => output.id)))
    }
  }

  const handleBulkAction = (action) => {
    console.log(`Performing ${action} on outputs:`, Array.from(selectedOutputs))
    // Implement bulk actions here
    setSelectedOutputs(new Set())
  }

  const handleViewOutput = (output) => {
    // Open output in modal or new tab
    console.log('Viewing output:', output)
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Output Management</h1>
        <p className="text-gray-400">View, organize, and manage outputs from your AI workflows</p>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search outputs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>

        <select
          value={filterWorkflow}
          onChange={(e) => setFilterWorkflow(e.target.value)}
          className="input"
        >
          {workflows.map(workflow => (
            <option key={workflow.id} value={workflow.id}>
              {workflow.name}
            </option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="input"
        >
          {statusOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Bulk Actions */}
      {selectedOutputs.size > 0 && (
        <div className="card mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">
              {selectedOutputs.size} output{selectedOutputs.size !== 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleBulkAction('download')}
                className="btn-secondary text-sm flex items-center space-x-1"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
              <button
                onClick={() => handleBulkAction('archive')}
                className="btn-secondary text-sm flex items-center space-x-1"
              >
                <Archive className="w-4 h-4" />
                <span>Archive</span>
              </button>
              <button
                onClick={() => handleBulkAction('delete')}
                className="bg-red-600 text-white px-3 py-2 rounded-md text-sm flex items-center space-x-1 hover:bg-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Outputs List */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4">
                  <input
                    type="checkbox"
                    checked={selectedOutputs.size === filteredOutputs.length && filteredOutputs.length > 0}
                    onChange={handleSelectAll}
                    className="rounded"
                  />
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Output</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Workflow</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Created</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Size</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOutputs.map((output) => {
                const TypeIcon = getTypeIcon(output.type)
                return (
                  <tr key={output.id} className="border-b border-gray-700 hover:bg-gray-800/50">
                    <td className="py-4 px-4">
                      <input
                        type="checkbox"
                        checked={selectedOutputs.has(output.id)}
                        onChange={() => handleSelectOutput(output.id)}
                        className="rounded"
                      />
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-start space-x-3">
                        <TypeIcon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-medium text-text truncate">
                            {output.title}
                          </h4>
                          <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                            {output.content}
                          </p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {output.tags.map((tag, index) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-700 text-gray-300"
                              >
                                <Tag className="w-3 h-3 mr-1" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-300">{output.workflowName}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(output.status)}`}>
                        {output.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center text-sm text-gray-400">
                        <Calendar className="w-4 h-4 mr-1" />
                        {format(new Date(output.createdAt), 'MMM d, HH:mm')}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-400">{output.size}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleViewOutput(output)}
                          className="p-1 text-gray-400 hover:text-accent transition-colors"
                          title="View output"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1 text-gray-400 hover:text-blue-400 transition-colors"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1 text-gray-400 hover:text-green-400 transition-colors"
                          title="Open external"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {filteredOutputs.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text mb-2">No outputs found</h3>
              <p className="text-gray-400">
                {searchTerm || filterStatus !== 'all' || filterWorkflow !== 'all'
                  ? 'Try adjusting your filters or search terms.'
                  : 'Your workflow outputs will appear here once they start generating results.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Pagination would go here if needed */}
    </div>
  )
}

export default OutputManagement