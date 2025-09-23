"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { LockClosedIcon, EnvelopeIcon } from '@heroicons/react/24/outline'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Login failed')
      toast.success('Logged in')
      router.push('/')
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-md">
            <LockClosedIcon className="w-10 h-10 text-white" />
          </div>
        </div>
      <div className="flex items-center gap-2 mb-2">
        <LockClosedIcon className="w-6 h-6 text-blue-600" />
        <h1 className="text-2xl font-semibold">Login</h1>
      </div>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1 flex items-center gap-1">
            <EnvelopeIcon className="w-4 h-4 text-gray-500" />
            Email
          </label>
          <input type="email" className="w-full border rounded px-3 py-2" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1 flex items-center gap-1">
            <LockClosedIcon className="w-4 h-4 text-gray-500" />
            Password
          </label>
          <input type="password" className="w-full border rounded px-3 py-2" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <button disabled={loading} className="w-full bg-blue-600 text-white rounded py-2">{loading ? 'Logging in...' : 'Login'}</button>
      </form>
      <p className="text-sm mt-3">No account? <a className="text-blue-600" href="/signup">Sign up</a></p>
      </div>
    </div>
  )
}


