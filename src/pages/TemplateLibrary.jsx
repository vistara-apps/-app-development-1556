import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Search, 
  Filter, 
  Star, 
  Download, 
  Play, 
  Copy,
  Zap,
  Mail,
  MessageSquare,
  FileText,
  BarChart3,
  Calendar,
  Users
} from 'lucide-react'
import toast from 'react-hot-toast'

const TemplateLibrary = () => {
  const [templates, setTemplates] = useState([])
  const [filteredTemplates, setFilteredTemplates] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const navigate = useNavigate()

  useEffect(() => {
    // Mock data for demonstration
    const mockTemplates = [
      {
        id: '1',
        name: 'Email Summarizer',
        description: 'Automatically summarize important emails and create daily digests',
        category: 'productivity',
        rating: 4.8,
        downloads: 1247,
        author: 'FlowForge Team',
        tags: ['email', 'summary', 'productivity'],
        icon: Mail,
        difficulty: 'beginner',
        premium: false,
        estimatedTime: '5 minutes',
        nodes: 4,
      },
      {
        id: '2',
        name: 'Social Media Monitor',
        description: 'Track brand mentions across social platforms and respond automatically',
        category: 'marketing',
        rating: 4.6,
        downloads: 892,
        author: 'Community',
        tags: ['social', 'monitoring', 'automation'],
        icon: MessageSquare,
        difficulty: 'intermediate',
        premium: true,
        estimatedTime: '15 minutes',
        nodes: 8,
      },
      {
        id: '3',
        name: 'Content Generator',
        description: 'Generate blog posts, articles, and marketing copy from prompts',
        category: 'content',
        rating: 4.9,
        downloads: 2103,
        author: 'FlowForge Team',
        tags: ['content', 'ai', 'writing'],
        icon: FileText,
        difficulty: 'beginner',
        premium: false,
        estimatedTime: '8 minutes',
        nodes: 5,
      },
      {
        id: '4',
        name: 'Sales Lead Qualifier',
        description: 'Automatically qualify and score incoming sales leads',
        category: 'sales',
        rating: 4.7,
        downloads: 654,
        author: 'Business Pro',
        tags: ['sales', 'leads', 'crm'],
        icon: Users,
        difficulty: 'advanced',
        premium: true,
        estimatedTime: '25 minutes',
        nodes: 12,
      },
      {
        id: '5',
        name: 'Meeting Scheduler',
        description: 'Smart calendar integration and meeting scheduling assistant',
        category: 'productivity',
        rating: 4.5,
        downloads: 456,
        author: 'Calendar Expert',
        tags: ['calendar', 'scheduling', 'meetings'],
        icon: Calendar,
        difficulty: 'intermediate',
        premium: false,
        estimatedTime: '12 minutes',
        nodes: 7,
      },
      {
        id: '6',
        name: 'Analytics Reporter',
        description: 'Generate automated reports from your business data',
        category: 'analytics',
        rating: 4.4,
        downloads: 789,
        author: 'Data Insights',
        tags: ['analytics', 'reports', 'data'],
        icon: BarChart3,
        difficulty: 'advanced',
        premium: true,
        estimatedTime: '30 minutes',
        nodes: 15,
      },
    ]

    setTemplates(mockTemplates)
    setFilteredTemplates(mockTemplates)
  }, [])

  useEffect(() => {
    let filtered = templates

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(template =>
        template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(template => template.category === selectedCategory)
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.downloads - a.downloads
        case 'rating':
          return b.rating - a.rating
        case 'newest':
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        case 'name':
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

    setFilteredTemplates(filtered)
  }, [templates, searchTerm, selectedCategory, sortBy])

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'productivity', label: 'Productivity' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'content', label: 'Content' },
    { value: 'sales', label: 'Sales' },
    { value: 'analytics', label: 'Analytics' },
  ]

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest' },
    { value: 'name', label: 'Name A-Z' },
  ]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-400 bg-green-900/20'
      case 'intermediate':
        return 'text-yellow-400 bg-yellow-900/20'
      case 'advanced':
        return 'text-red-400 bg-red-900/20'
      default:
        return 'text-gray-400 bg-gray-900/20'
    }
  }

  const handleUseTemplate = (template) => {
    if (template.premium) {
      // Check subscription status
      toast.error('This template requires a Pro subscription')
      return
    }

    // Navigate to workflow editor with template
    navigate('/app/workflow', {
      state: {
        template: template,
        templateConfig: {
          name: template.name,
          description: template.description,
          // Mock template configuration
          nodes: [],
          edges: []
        }
      }
    })
    
    toast.success(`Using template: ${template.name}`)
  }

  const handlePreviewTemplate = (template) => {
    // Open template preview modal
    console.log('Previewing template:', template)
    toast.info('Template preview coming soon!')
  }

  const handleCloneTemplate = (template) => {
    // Clone template to user's workspace
    console.log('Cloning template:', template)
    toast.success('Template cloned to your workspace!')
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Template Library</h1>
        <p className="text-gray-400">Browse and use pre-built workflow templates to get started quickly</p>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="input"
        >
          {categories.map(category => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="input"
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => {
          const IconComponent = template.icon
          return (
            <div key={template.id} className="card hover:shadow-lg transition-shadow">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text">{template.name}</h3>
                    {template.premium && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-900/20 text-yellow-400">
                        Premium
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-sm text-gray-400">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{template.rating}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                {template.description}
              </p>

              {/* Metadata */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Author: {template.author}</span>
                  <div className="flex items-center space-x-1">
                    <Download className="w-3 h-3" />
                    <span>{template.downloads.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className={`px-2 py-1 rounded-full ${getDifficultyColor(template.difficulty)}`}>
                    {template.difficulty}
                  </span>
                  <span className="text-gray-500">{template.estimatedTime}</span>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{template.nodes} nodes</span>
                  <span>Category: {template.category}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {template.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-700 text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
                {template.tags.length > 3 && (
                  <span className="text-xs text-gray-500">
                    +{template.tags.length - 3} more
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleUseTemplate(template)}
                  className="btn-primary flex-1 text-sm flex items-center justify-center space-x-1"
                >
                  <Zap className="w-4 h-4" />
                  <span>Use Template</span>
                </button>

                <button
                  onClick={() => handlePreviewTemplate(template)}
                  className="p-2 text-gray-400 hover:text-accent hover:bg-gray-700 rounded-md transition-colors"
                  title="Preview template"
                >
                  <Play className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleCloneTemplate(template)}
                  className="p-2 text-gray-400 hover:text-blue-400 hover:bg-gray-700 rounded-md transition-colors"
                  title="Clone template"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <Zap className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text mb-2">No templates found</h3>
          <p className="text-gray-400">
            {searchTerm || selectedCategory !== 'all'
              ? 'Try adjusting your search or filter criteria.'
              : 'Templates will be available soon.'}
          </p>
        </div>
      )}

      {/* Call to Action */}
      <div className="card text-center mt-8">
        <h3 className="text-lg font-semibold text-text mb-2">Can't find what you're looking for?</h3>
        <p className="text-gray-400 mb-4">
          Request a custom template or create your own and share with the community.
        </p>
        <div className="flex items-center justify-center space-x-4">
          <button className="btn-secondary">Request Template</button>
          <button 
            onClick={() => navigate('/app/workflow')}
            className="btn-primary"
          >
            Create Custom Workflow
          </button>
        </div>
      </div>
    </div>
  )
}

export default TemplateLibrary