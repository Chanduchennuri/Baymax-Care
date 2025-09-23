"use client"
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { UserCircleIcon, LinkIcon, PhotoIcon } from '@heroicons/react/24/outline'

export default function ProfilePage() {
  const [form, setForm] = useState({
    name: '',
    avatarUrl: '',
    bio: '',
    twitterUrl: '',
    linkedinUrl: '',
    githubUrl: ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch('/api/profile')
        if (res.ok) {
          const data = await res.json()
          setForm({
            name: data.name || '',
            avatarUrl: data.avatarUrl || '',
            bio: data.bio || '',
            twitterUrl: data.twitterUrl || '',
            linkedinUrl: data.linkedinUrl || '',
            githubUrl: data.githubUrl || ''
          })
        }
      } catch {}
    })()
  }, [])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error('Failed to update profile')
      toast.success('Profile updated')
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3">
        {/* Avatar preview */}
        {form.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={form.avatarUrl} alt="avatar" className="w-16 h-16 rounded-full object-cover" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
            <UserCircleIcon className="w-8 h-8 text-white" />
          </div>
        )}
        <div className="flex items-center gap-2">
          <UserCircleIcon className="w-7 h-7 text-blue-600" />
          <h1 className="text-2xl font-semibold">Profile</h1>
        </div>
      </div>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1 flex items-center gap-1"><PhotoIcon className="w-4 h-4 text-gray-500" /> Avatar URL</label>
          <input className="w-full border rounded px-3 py-2" value={form.avatarUrl} onChange={e => setForm({ ...form, avatarUrl: e.target.value })} placeholder="https://.../avatar.jpg" />
        </div>
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input className="w-full border rounded px-3 py-2" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="block text-sm mb-1">Bio</label>
          <textarea className="w-full border rounded px-3 py-2" rows={3} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1 flex items-center gap-1"><LinkIcon className="w-4 h-4 text-gray-500" /> Twitter</label>
            <input className="w-full border rounded px-3 py-2" value={form.twitterUrl} onChange={e => setForm({ ...form, twitterUrl: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm mb-1 flex items-center gap-1"><LinkIcon className="w-4 h-4 text-gray-500" /> LinkedIn</label>
            <input className="w-full border rounded px-3 py-2" value={form.linkedinUrl} onChange={e => setForm({ ...form, linkedinUrl: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm mb-1 flex items-center gap-1"><LinkIcon className="w-4 h-4 text-gray-500" /> GitHub</label>
            <input className="w-full border rounded px-3 py-2" value={form.githubUrl} onChange={e => setForm({ ...form, githubUrl: e.target.value })} />
          </div>
        </div>
        <button disabled={loading} className="bg-blue-600 text-white rounded px-4 py-2">{loading ? 'Saving...' : 'Save changes'}</button>
      </form>
    </div>
  )
}



