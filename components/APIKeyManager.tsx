'use client'

import { useState, useEffect } from 'react'
import { KeyIcon, EyeIcon, EyeSlashIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

export default function APIKeyManager() {
  const [apiKey, setApiKey] = useState('')
  const [showKey, setShowKey] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [keyStatus, setKeyStatus] = useState<'none' | 'valid' | 'invalid'>('none')

  useEffect(() => {
    checkKeyStatus()
  }, [])

  const checkKeyStatus = async () => {
    try {
      const response = await fetch('/api/keys?key=GEMINI_API_KEY')
      if (response.ok) {
        setKeyStatus('valid')
        setApiKey('sk-...') // Show placeholder
      } else {
        setKeyStatus('none')
      }
    } catch (error) {
      setKeyStatus('none')
    }
  }

  const saveAPIKey = async () => {
    if (!apiKey.trim()) {
      toast.error('Please enter an API key')
      return
    }

    if (apiKey.length < 20) {
      toast.error('Please enter a valid Gemini API key')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/keys', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          key: 'GEMINI_API_KEY',
          value: apiKey
        }),
      })

      if (response.ok) {
        toast.success('API key saved successfully!')
        setKeyStatus('valid')
        setApiKey('sk-...') // Hide the actual key
      } else {
        const error = await response.json()
        toast.error(error.error || 'Failed to save API key')
        setKeyStatus('invalid')
      }
    } catch (error) {
      toast.error('Failed to save API key')
      setKeyStatus('invalid')
    }
    setIsLoading(false)
  }

  const deleteAPIKey = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/keys?key=GEMINI_API_KEY', {
        method: 'DELETE',
      })

      if (response.ok) {
        toast.success('API key deleted successfully!')
        setKeyStatus('none')
        setApiKey('')
      } else {
        toast.error('Failed to delete API key')
      }
    } catch (error) {
      toast.error('Failed to delete API key')
    }
    setIsLoading(false)
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-3 mb-4">
        <KeyIcon className="w-6 h-6 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">API Key Management</h3>
      </div>

      <div className="space-y-4">
        {/* Status Indicator */}
        <div className="flex items-center space-x-2">
          {keyStatus === 'valid' && (
            <>
              <CheckCircleIcon className="w-5 h-5 text-green-500" />
              <span className="text-sm text-green-700">Gemini API key is configured</span>
            </>
          )}
          {keyStatus === 'invalid' && (
            <>
              <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
              <span className="text-sm text-red-700">Invalid API key</span>
            </>
          )}
          {keyStatus === 'none' && (
            <>
              <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-yellow-700">No API key configured</span>
            </>
          )}
        </div>

        {/* API Key Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gemini API Key
          </label>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="your-gemini-api-key-here"
              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showKey ? (
                <EyeSlashIcon className="w-5 h-5" />
              ) : (
                <EyeIcon className="w-5 h-5" />
              )}
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Get your API key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google AI Studio</a>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={saveAPIKey}
            disabled={isLoading || !apiKey.trim()}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Saving...' : 'Save API Key'}
          </button>
          
          {keyStatus === 'valid' && (
            <button
              onClick={deleteAPIKey}
              disabled={isLoading}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Deleting...' : 'Delete'}
            </button>
          )}
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <h4 className="text-sm font-medium text-blue-900 mb-2">Instructions:</h4>
          <ol className="text-xs text-blue-800 space-y-1 list-decimal list-inside">
            <li>Visit Google AI Studio and create an account</li>
            <li>Navigate to API Keys section</li>
            <li>Create a new secret key</li>
            <li>Copy the key (starts with "sk-")</li>
            <li>Paste it above and click "Save API Key"</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
