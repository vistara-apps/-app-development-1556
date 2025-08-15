import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { 
  Mic, 
  Workflow, 
  BarChart3, 
  Zap, 
  ArrowRight,
  Check,
  Play
} from 'lucide-react'
import toast from 'react-hot-toast'

const LandingPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const { signUp, signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { error } = isSignUp 
        ? await signUp(email, password)
        : await signIn(email, password)

      if (error) {
        toast.error(error.message)
      } else {
        navigate('/app')
        toast.success(isSignUp ? 'Account created successfully!' : 'Welcome back!')
      }
    } catch (error) {
      toast.error('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const features = [
    {
      icon: Mic,
      title: 'Voice-to-Workflow Builder',
      description: 'Speak your ideas and watch them transform into visual AI workflows automatically.',
    },
    {
      icon: Workflow,
      title: 'Visual Workflow Editor',
      description: 'Drag, drop, and connect workflow components with an intuitive interface.',
    },
    {
      icon: BarChart3,
      title: 'Performance Dashboard',
      description: 'Monitor your AI agents with real-time analytics and success metrics.',
    },
    {
      icon: Zap,
      title: 'Template Library',
      description: 'Get started quickly with pre-built workflows for common use cases.',
    },
  ]

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      features: [
        'Up to 3 workflows',
        'Basic templates',
        'Community support',
        'Voice input (limited)',
      ],
    },
    {
      name: 'Pro',
      price: '$20',
      period: '/month',
      features: [
        'Unlimited workflows',
        'Advanced templates',
        'Priority support',
        'Advanced AI models',
        'Performance analytics',
      ],
      popular: true,
    },
    {
      name: 'Business',
      price: '$50',
      period: '/month',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Custom integrations',
        'Dedicated support',
        'Enterprise security',
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Header */}
      <header className="border-b border-gray-700">
        <div className="max-w-container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Mic className="w-8 h-8 text-accent" />
              <h1 className="text-2xl font-bold">FlowForge AI</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-gray-300 hover:text-white transition-colors"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-container mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Speak your AI agent into existence
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Create powerful AI workflows with just your voice. No coding required.
            FlowForge AI transforms your spoken ideas into visual, deployable AI agents.
          </p>
          
          {/* Demo Video Placeholder */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="aspect-video bg-surface rounded-lg border border-gray-700 flex items-center justify-center">
              <div className="text-center">
                <Play className="w-16 h-16 text-accent mx-auto mb-4" />
                <p className="text-gray-400">Watch FlowForge AI in Action</p>
              </div>
            </div>
          </div>

          {/* Auth Form */}
          <div className="max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="card">
              <h2 className="text-2xl font-bold mb-6 text-center">
                {isSignUp ? 'Start Building Today' : 'Welcome Back'}
              </h2>
              
              <div className="space-y-4">
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input w-full"
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input w-full"
                  required
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <span>{loading ? 'Loading...' : (isSignUp ? 'Create Account' : 'Sign In')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface/50">
        <div className="max-w-container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-300">
              Everything you need to build and deploy AI agents
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <feature.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple Pricing</h2>
            <p className="text-xl text-gray-300">
              Choose the plan that works for you
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`card relative ${
                  plan.popular ? 'border-accent' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-400 ml-1">{plan.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button
                  className={`w-full py-3 rounded-md font-medium transition-colors ${
                    plan.popular
                      ? 'bg-accent text-white hover:bg-accent/90'
                      : 'btn-secondary'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-700 py-8">
        <div className="max-w-container mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Mic className="w-6 h-6 text-accent" />
            <span className="text-lg font-semibold">FlowForge AI</span>
          </div>
          <p className="text-gray-400">
            © 2024 FlowForge AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage