import React, { useState } from 'react'
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Key, 
  Webhook,
  Volume2,
  Monitor,
  Moon,
  Sun,
  Globe,
  Save,
  Trash2
} from 'lucide-react'
import toast from 'react-hot-toast'

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile')
  const [settings, setSettings] = useState({
    profile: {
      name: 'John Doe',
      email: 'john@example.com',
      company: 'FlowForge Inc.',
      timezone: 'America/New_York',
    },
    notifications: {
      workflowCompleted: true,
      workflowFailed: true,
      weeklyDigest: true,
      marketingEmails: false,
      browser: true,
      email: true,
    },
    voice: {
      language: 'en-US',
      autoTranscribe: true,
      noiseReduction: true,
      voiceCommands: true,
    },
    integrations: {
      openaiKey: '',
      supabaseUrl: '',
      supabaseKey: '',
      stripePublishableKey: '',
    },
    appearance: {
      theme: 'dark',
      language: 'en',
      compactMode: false,
    },
    security: {
      twoFactorEnabled: false,
      sessionTimeout: '24h',
      apiAccess: true,
    },
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'voice', label: 'Voice & AI', icon: Volume2 },
    { id: 'integrations', label: 'Integrations', icon: Webhook },
    { id: 'appearance', label: 'Appearance', icon: Monitor },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ]

  const handleSettingChange = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }))
  }

  const handleSave = () => {
    // Save settings
    toast.success('Settings saved successfully!')
  }

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Full Name
        </label>
        <input
          type="text"
          value={settings.profile.name}
          onChange={(e) => handleSettingChange('profile', 'name', e.target.value)}
          className="input w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Email Address
        </label>
        <input
          type="email"
          value={settings.profile.email}
          onChange={(e) => handleSettingChange('profile', 'email', e.target.value)}
          className="input w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Company
        </label>
        <input
          type="text"
          value={settings.profile.company}
          onChange={(e) => handleSettingChange('profile', 'company', e.target.value)}
          className="input w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Timezone
        </label>
        <select
          value={settings.profile.timezone}
          onChange={(e) => handleSettingChange('profile', 'timezone', e.target.value)}
          className="input w-full"
        >
          <option value="America/New_York">Eastern Time (ET)</option>
          <option value="America/Chicago">Central Time (CT)</option>
          <option value="America/Denver">Mountain Time (MT)</option>
          <option value="America/Los_Angeles">Pacific Time (PT)</option>
          <option value="UTC">UTC</option>
        </select>
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text mb-4">Workflow Notifications</h3>
        <div className="space-y-3">
          {Object.entries({
            workflowCompleted: 'Workflow completed successfully',
            workflowFailed: 'Workflow failed or encountered errors',
            weeklyDigest: 'Weekly performance digest',
            marketingEmails: 'Product updates and marketing emails',
          }).map(([key, label]) => (
            <label key={key} className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifications[key]}
                onChange={(e) => handleSettingChange('notifications', key, e.target.checked)}
                className="rounded mr-3"
              />
              <span className="text-gray-300">{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-text mb-4">Delivery Channels</h3>
        <div className="space-y-3">
          {Object.entries({
            browser: 'Browser notifications',
            email: 'Email notifications',
          }).map(([key, label]) => (
            <label key={key} className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifications[key]}
                onChange={(e) => handleSettingChange('notifications', key, e.target.checked)}
                className="rounded mr-3"
              />
              <span className="text-gray-300">{label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )

  const renderVoiceSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Voice Language
        </label>
        <select
          value={settings.voice.language}
          onChange={(e) => handleSettingChange('voice', 'language', e.target.value)}
          className="input w-full"
        >
          <option value="en-US">English (US)</option>
          <option value="en-GB">English (UK)</option>
          <option value="es-ES">Spanish</option>
          <option value="fr-FR">French</option>
          <option value="de-DE">German</option>
        </select>
      </div>

      <div className="space-y-3">
        {Object.entries({
          autoTranscribe: 'Auto-transcribe voice input',
          noiseReduction: 'Enable noise reduction',
          voiceCommands: 'Enable voice commands throughout the app',
        }).map(([key, label]) => (
          <label key={key} className="flex items-center">
            <input
              type="checkbox"
              checked={settings.voice[key]}
              onChange={(e) => handleSettingChange('voice', key, e.target.checked)}
              className="rounded mr-3"
            />
            <span className="text-gray-300">{label}</span>
          </label>
        ))}
      </div>
    </div>
  )

  const renderIntegrationSettings = () => (
    <div className="space-y-6">
      <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-2">
          <Key className="w-5 h-5 text-yellow-400" />
          <span className="text-sm font-medium text-yellow-400">API Keys</span>
        </div>
        <p className="text-sm text-yellow-300">
          These keys are stored securely and encrypted. Never share your API keys publicly.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          OpenAI API Key
        </label>
        <input
          type="password"
          value={settings.integrations.openaiKey}
          onChange={(e) => handleSettingChange('integrations', 'openaiKey', e.target.value)}
          placeholder="sk-..."
          className="input w-full"
        />
        <p className="text-xs text-gray-500 mt-1">
          Required for AI features and voice transcription
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Supabase Project URL
        </label>
        <input
          type="url"
          value={settings.integrations.supabaseUrl}
          onChange={(e) => handleSettingChange('integrations', 'supabaseUrl', e.target.value)}
          placeholder="https://your-project.supabase.co"
          className="input w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Supabase Anon Key
        </label>
        <input
          type="password"
          value={settings.integrations.supabaseKey}
          onChange={(e) => handleSettingChange('integrations', 'supabaseKey', e.target.value)}
          placeholder="eyJ..."
          className="input w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Stripe Publishable Key
        </label>
        <input
          type="text"
          value={settings.integrations.stripePublishableKey}
          onChange={(e) => handleSettingChange('integrations', 'stripePublishableKey', e.target.value)}
          placeholder="pk_..."
          className="input w-full"
        />
        <p className="text-xs text-gray-500 mt-1">
          Required for subscription billing
        </p>
      </div>
    </div>
  )

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Theme
        </label>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'dark', label: 'Dark', icon: Moon },
            { value: 'light', label: 'Light', icon: Sun },
            { value: 'system', label: 'System', icon: Monitor },
          ].map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => handleSettingChange('appearance', 'theme', value)}
              className={`p-3 rounded-lg border-2 transition-colors ${
                settings.appearance.theme === value
                  ? 'border-accent bg-accent/10'
                  : 'border-gray-600 hover:border-gray-500'
              }`}
            >
              <Icon className="w-6 h-6 mx-auto mb-2 text-gray-400" />
              <span className="text-sm text-gray-300">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Language
        </label>
        <select
          value={settings.appearance.language}
          onChange={(e) => handleSettingChange('appearance', 'language', e.target.value)}
          className="input w-full"
        >
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="fr">Français</option>
          <option value="de">Deutsch</option>
        </select>
      </div>

      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={settings.appearance.compactMode}
            onChange={(e) => handleSettingChange('appearance', 'compactMode', e.target.checked)}
            className="rounded mr-3"
          />
          <span className="text-gray-300">Compact mode (denser UI)</span>
        </label>
      </div>
    </div>
  )

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text mb-4">Two-Factor Authentication</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-300">Add an extra layer of security to your account</p>
            <p className="text-sm text-gray-500">Requires authenticator app</p>
          </div>
          <button
            onClick={() => handleSettingChange('security', 'twoFactorEnabled', !settings.security.twoFactorEnabled)}
            className={`px-4 py-2 rounded-md transition-colors ${
              settings.security.twoFactorEnabled
                ? 'bg-green-600 text-white'
                : 'bg-gray-600 text-gray-300'
            }`}
          >
            {settings.security.twoFactorEnabled ? 'Enabled' : 'Enable'}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Session Timeout
        </label>
        <select
          value={settings.security.sessionTimeout}
          onChange={(e) => handleSettingChange('security', 'sessionTimeout', e.target.value)}
          className="input w-full"
        >
          <option value="1h">1 hour</option>
          <option value="8h">8 hours</option>
          <option value="24h">24 hours</option>
          <option value="7d">7 days</option>
          <option value="30d">30 days</option>
        </select>
      </div>

      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={settings.security.apiAccess}
            onChange={(e) => handleSettingChange('security', 'apiAccess', e.target.checked)}
            className="rounded mr-3"
          />
          <span className="text-gray-300">Enable API access for third-party integrations</span>
        </label>
      </div>

      <div className="pt-4 border-t border-gray-700">
        <h3 className="text-lg font-medium text-text mb-4">Danger Zone</h3>
        <button className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors">
          <Trash2 className="w-4 h-4" />
          <span>Delete Account</span>
        </button>
      </div>
    </div>
  )

  const renderBillingSettings = () => (
    <div className="space-y-6">
      <div className="card bg-accent/10 border-accent/20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-medium text-text">Current Plan</h3>
            <p className="text-gray-400">Free Plan</p>
          </div>
          <button className="btn-primary">Upgrade to Pro</button>
        </div>
        <div className="text-sm text-gray-400">
          <p>• Up to 3 workflows</p>
          <p>• Basic templates</p>
          <p>• Community support</p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-text mb-4">Usage</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-300">Workflows</span>
            <span className="text-gray-400">2 / 3</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-accent h-2 rounded-full" style={{ width: '66%' }}></div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-text mb-4">Billing History</h3>
        <div className="text-center py-8 text-gray-500">
          <p>No billing history available</p>
          <p className="text-sm">Upgrade to see your invoices</p>
        </div>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileSettings()
      case 'notifications':
        return renderNotificationSettings()
      case 'voice':
        return renderVoiceSettings()
      case 'integrations':
        return renderIntegrationSettings()
      case 'appearance':
        return renderAppearanceSettings()
      case 'security':
        return renderSecuritySettings()
      case 'billing':
        return renderBillingSettings()
      default:
        return null
    }
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account settings and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-accent text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <tab.icon className="w-5 h-5 mr-3" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text">
                {tabs.find(tab => tab.id === activeTab)?.label}
              </h2>
              {activeTab !== 'billing' && (
                <button
                  onClick={handleSave}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              )}
            </div>

            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings