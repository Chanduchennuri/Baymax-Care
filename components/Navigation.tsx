'use client'

import { useState } from 'react'
import Link from 'next/link'
import Logo from './Logo'
import { usePathname } from 'next/navigation'
import {
  HomeIcon,
  ChatBubbleLeftRightIcon,
  ExclamationTriangleIcon,
  HeartIcon,
  CameraIcon,
  DocumentTextIcon,
  NewspaperIcon,
  CreditCardIcon,
  Bars3Icon,
  XMarkIcon,
  BookOpenIcon,
  Cog6ToothIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'AI Chat', href: '/chat', icon: ChatBubbleLeftRightIcon },
  { name: 'Emergency', href: '/emergency', icon: ExclamationTriangleIcon },
  { name: 'Ayurveda', href: '/ayurveda', icon: HeartIcon },
  { name: 'Diagnosis', href: '/diagnosis', icon: CameraIcon },
  { name: 'Prescriptions', href: '/prescriptions', icon: DocumentTextIcon },
  { name: 'Health News', href: '/news', icon: NewspaperIcon },
  { name: 'Payments', href: '/payments', icon: CreditCardIcon },
  { name: 'Documentation', href: '/documentation', icon: BookOpenIcon },
  { name: 'Profile', href: '/profile', icon: UserCircleIcon },
  { name: 'Settings', href: '/settings', icon: Cog6ToothIcon },
]

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="w-8 h-8" />
              <span className="text-lg sm:text-xl font-bold text-gray-900">BaymaxCare</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`nav-item ${isActive ? 'nav-item-active' : 'nav-item-inactive'}`}
                >
                  <item.icon className="w-4 h-4 mr-2" />
                  <span className="hidden xl:inline">{item.name}</span>
                </Link>
              )
            })}
          </div>

          {/* Auth Links */}
          <div className="hidden lg:flex items-center space-x-2">
            <Link href="/login" className="px-3 py-2 text-sm text-gray-700 hover:text-gray-900">Login</Link>
            <Link href="/signup" className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md">Sign up</Link>
            <button
              onClick={async () => { await fetch('/api/auth/logout', { method: 'POST' }); window.location.href = '/' }}
              className="px-3 py-2 text-sm text-gray-700 hover:text-gray-900"
            >Logout</button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              className="text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 p-2 rounded-md"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200 max-h-screen overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </div>
          <div className="px-2 pb-3 flex space-x-2 border-t border-gray-200 mt-2">
            <Link href="/login" className="px-3 py-2 text-sm text-gray-700">Login</Link>
            <Link href="/signup" className="px-3 py-2 text-sm text-white bg-blue-600 rounded-md">Sign up</Link>
            <button
              onClick={async () => { await fetch('/api/auth/logout', { method: 'POST' }); window.location.href = '/' }}
              className="px-3 py-2 text-sm text-gray-700"
            >Logout</button>
          </div>
        </div>
      )}
    </nav>
  )
}

