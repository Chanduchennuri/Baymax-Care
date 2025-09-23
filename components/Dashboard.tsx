'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  HeartIcon, 
  ExclamationTriangleIcon, 
  ChatBubbleLeftRightIcon,
  CameraIcon,
  DocumentTextIcon,
  NewspaperIcon,
  ClockIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

interface HealthMetric {
  id: string
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'stable'
  icon: React.ComponentType<any>
}

interface QuickAction {
  id: string
  title: string
  description: string
  href: string
  icon: React.ComponentType<any>
  color: string
}

interface RecentActivity {
  id: string
  title: string
  time: string
  type: 'consultation' | 'prescription' | 'emergency' | 'chat'
}

export default function Dashboard() {
  const [aiInsights, setAiInsights] = useState<string>('')
  const [isLoadingInsights, setIsLoadingInsights] = useState(false)
  
  const [healthMetrics] = useState<HealthMetric[]>([
    {
      id: '1',
      title: 'Health Score',
      value: '85%',
      change: '+5%',
      trend: 'up',
      icon: HeartIcon
    },
    {
      id: '2',
      title: 'Active Prescriptions',
      value: '3',
      change: '0',
      trend: 'stable',
      icon: DocumentTextIcon
    },
    {
      id: '3',
      title: 'Consultations',
      value: '12',
      change: '+2',
      trend: 'up',
      icon: ChatBubbleLeftRightIcon
    },
    {
      id: '4',
      title: 'Emergency Calls',
      value: '0',
      change: '0',
      trend: 'stable',
      icon: ExclamationTriangleIcon
    }
  ])

  const [quickActions] = useState<QuickAction[]>([
    {
      id: '1',
      title: 'AI Health Chat',
      description: 'Get instant health advice',
      href: '/chat',
      icon: ChatBubbleLeftRightIcon,
      color: 'bg-blue-500'
    },
    {
      id: '2',
      title: 'Emergency Response',
      description: 'Quick emergency assistance',
      href: '/emergency',
      icon: ExclamationTriangleIcon,
      color: 'bg-red-500'
    },
    {
      id: '3',
      title: 'Upload Symptoms',
      description: 'Share photos for diagnosis',
      href: '/diagnosis',
      icon: CameraIcon,
      color: 'bg-green-500'
    },
    {
      id: '4',
      title: 'Ayurvedic Wellness',
      description: 'Traditional healing methods',
      href: '/ayurveda',
      icon: HeartIcon,
      color: 'bg-purple-500'
    }
  ])

  const [recentActivities] = useState<RecentActivity[]>([
    {
      id: '1',
      title: 'AI consultation about headache',
      time: '2 hours ago',
      type: 'chat'
    },
    {
      id: '2',
      title: 'Prescription renewed: Vitamin D',
      time: '1 day ago',
      type: 'prescription'
    },
    {
      id: '3',
      title: 'Emergency contact added',
      time: '3 days ago',
      type: 'emergency'
    },
    {
      id: '4',
      title: 'Symptom photo uploaded',
      time: '1 week ago',
      type: 'consultation'
    }
  ])

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'chat':
        return ChatBubbleLeftRightIcon
      case 'prescription':
        return DocumentTextIcon
      case 'emergency':
        return ExclamationTriangleIcon
      case 'consultation':
        return CameraIcon
      default:
        return ClockIcon
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'chat':
        return 'text-blue-500'
      case 'prescription':
        return 'text-green-500'
      case 'emergency':
        return 'text-red-500'
      case 'consultation':
        return 'text-purple-500'
      default:
        return 'text-gray-500'
    }
  }

  const generateAIInsights = async () => {
    setIsLoadingInsights(true)
    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: 'Provide personalized health insights and recommendations for today',
          context: 'dashboard_insights'
        }),
      })
      
      if (response.ok) {
        const data = await response.json()
        setAiInsights(data.response)
      }
    } catch (error) {
      console.error('Error generating AI insights:', error)
      setAiInsights("I'm here to help with your health journey! Ask me any questions about your symptoms, medications, or general wellness.")
    }
    setIsLoadingInsights(false)
  }

  useEffect(() => {
    generateAIInsights()
  }, [])

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-4 sm:p-6 text-white">
        <h1 className="text-xl sm:text-2xl font-bold mb-2">Welcome back!</h1>
        <p className="text-blue-100 text-sm sm:text-base">Your AI health companion is ready to assist you</p>
      </div>

      {/* Health Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {healthMetrics.map((metric) => (
          <div key={metric.id} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                <p className={`text-sm ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                  {metric.change} from last week
                </p>
              </div>
              <div className="p-3 bg-primary-100 rounded-lg">
                <metric.icon className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.id}
              href={action.href}
              className="card hover:shadow-md transition-shadow duration-200 group"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-3 rounded-lg ${action.color}`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
                <ArrowRightIcon className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const IconComponent = getActivityIcon(activity.type)
              return (
                <div key={activity.id} className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg bg-gray-100`}>
                    <IconComponent className={`w-5 h-5 ${getActivityColor(activity.type)}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* AI Health Insights */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">AI Health Insights</h2>
            <button
              onClick={generateAIInsights}
              disabled={isLoadingInsights}
              className="text-sm text-blue-600 hover:text-blue-800 disabled:opacity-50"
            >
              {isLoadingInsights ? 'Generating...' : 'Refresh'}
            </button>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-blue-900 mb-1">Personalized Health Guidance</h3>
                <p className="text-sm text-blue-800 whitespace-pre-wrap">
                  {isLoadingInsights ? 'Generating personalized insights...' : aiInsights}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* API Key Management removed */}

        {/* Health Tips */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Today&apos;s Health Tip</h2>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <CheckCircleIcon className="w-6 h-6 text-green-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-green-900">Stay Hydrated</h3>
                <p className="text-sm text-green-700 mt-1">
                  Drink at least 8 glasses of water today. Proper hydration helps maintain energy levels and supports overall health.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <HeartIcon className="w-6 h-6 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-blue-900">Ayurvedic Reminder</h3>
                <p className="text-sm text-blue-700 mt-1">
                  Consider incorporating turmeric in your evening routine for its anti-inflammatory properties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

