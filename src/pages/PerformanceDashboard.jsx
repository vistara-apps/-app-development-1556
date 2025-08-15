import React, { useState, useEffect } from 'react'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { TrendingUp, TrendingDown, Activity, Clock, AlertTriangle } from 'lucide-react'

const PerformanceDashboard = () => {
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedWorkflow, setSelectedWorkflow] = useState('all')
  const [metrics, setMetrics] = useState({})
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    // Mock data for demonstration
    setMetrics({
      totalRuns: 1247,
      successRate: 94.2,
      avgExecutionTime: 2.3,
      errorRate: 5.8,
      runsTrend: 12.5,
      successTrend: -2.1,
      timeTrend: -8.7,
      errorTrend: 15.3,
    })

    setChartData([
      { date: '2024-01-15', runs: 45, success: 42, errors: 3, avgTime: 2.1 },
      { date: '2024-01-16', runs: 52, success: 49, errors: 3, avgTime: 2.4 },
      { date: '2024-01-17', runs: 38, success: 36, errors: 2, avgTime: 1.9 },
      { date: '2024-01-18', runs: 61, success: 58, errors: 3, avgTime: 2.8 },
      { date: '2024-01-19', runs: 47, success: 44, errors: 3, avgTime: 2.2 },
      { date: '2024-01-20', runs: 55, success: 52, errors: 3, avgTime: 2.5 },
      { date: '2024-01-21', runs: 63, success: 59, errors: 4, avgTime: 2.7 },
    ])
  }, [timeRange, selectedWorkflow])

  const workflows = [
    { id: 'all', name: 'All Workflows' },
    { id: '1', name: 'Email Summarizer' },
    { id: '2', name: 'Social Media Monitor' },
    { id: '3', name: 'Content Generator' },
  ]

  const pieData = [
    { name: 'Successful', value: 89, color: '#10B981' },
    { name: 'Failed', value: 6, color: '#EF4444' },
    { name: 'Timeout', value: 3, color: '#F59E0B' },
    { name: 'Cancelled', value: 2, color: '#6B7280' },
  ]

  const MetricCard = ({ title, value, unit, trend, icon: Icon, color }) => (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-400">{title}</h3>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      
      <div className="flex items-baseline space-x-2">
        <span className="text-2xl font-bold text-text">{value}</span>
        {unit && <span className="text-sm text-gray-400">{unit}</span>}
      </div>
      
      {trend !== undefined && (
        <div className="flex items-center mt-2">
          {trend > 0 ? (
            <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-400 mr-1" />
          )}
          <span className={`text-sm ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
            {Math.abs(trend)}%
          </span>
          <span className="text-sm text-gray-500 ml-1">vs last period</span>
        </div>
      )}
    </div>
  )

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Performance Dashboard</h1>
          <p className="text-gray-400">Monitor and analyze your AI agent performance</p>
        </div>

        <div className="flex items-center space-x-4">
          <select
            value={selectedWorkflow}
            onChange={(e) => setSelectedWorkflow(e.target.value)}
            className="input"
          >
            {workflows.map(workflow => (
              <option key={workflow.id} value={workflow.id}>
                {workflow.name}
              </option>
            ))}
          </select>

          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Runs"
          value={metrics.totalRuns?.toLocaleString()}
          trend={metrics.runsTrend}
          icon={Activity}
          color="text-blue-400"
        />
        <MetricCard
          title="Success Rate"
          value={metrics.successRate}
          unit="%"
          trend={metrics.successTrend}
          icon={TrendingUp}
          color="text-green-400"
        />
        <MetricCard
          title="Avg Execution Time"
          value={metrics.avgExecutionTime}
          unit="sec"
          trend={metrics.timeTrend}
          icon={Clock}
          color="text-purple-400"
        />
        <MetricCard
          title="Error Rate"
          value={metrics.errorRate}
          unit="%"
          trend={metrics.errorTrend}
          icon={AlertTriangle}
          color="text-red-400"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Execution Trends */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Execution Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="date" 
                stroke="#9CA3AF"
                fontSize={12}
                tickFormatter={(value) => new Date(value).toLocaleDateString()}
              />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="runs" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="Total Runs"
              />
              <Line 
                type="monotone" 
                dataKey="success" 
                stroke="#10B981" 
                strokeWidth={2}
                name="Successful"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Execution Time Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Execution Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="date" 
                stroke="#9CA3AF"
                fontSize={12}
                tickFormatter={(value) => new Date(value).toLocaleDateString()}
              />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Bar dataKey="avgTime" fill="#8B5CF6" name="Avg Time (sec)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Success Rate Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Run Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {pieData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded mr-2"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-300">{item.name}</span>
                </div>
                <span className="text-sm text-text font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card lg:col-span-2">
          <h3 className="text-lg font-semibold text-text mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { time: '2 minutes ago', workflow: 'Email Summarizer', status: 'success', duration: '1.8s' },
              { time: '5 minutes ago', workflow: 'Social Media Monitor', status: 'success', duration: '2.3s' },
              { time: '8 minutes ago', workflow: 'Content Generator', status: 'failed', duration: '0.5s' },
              { time: '12 minutes ago', workflow: 'Email Summarizer', status: 'success', duration: '2.1s' },
              { time: '15 minutes ago', workflow: 'Social Media Monitor', status: 'success', duration: '1.9s' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-400' : 'bg-red-400'
                  }`} />
                  <span className="text-sm text-text">{activity.workflow}</span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>{activity.duration}</span>
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PerformanceDashboard