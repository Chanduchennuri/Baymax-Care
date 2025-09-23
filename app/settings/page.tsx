import { Cog6ToothIcon, BellIcon, ShieldCheckIcon, LinkIcon, GlobeAltIcon, MoonIcon, LanguageIcon, KeyIcon } from '@heroicons/react/24/outline'

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center gap-2 mb-4">
        <Cog6ToothIcon className="w-7 h-7 text-blue-600" />
        <h1 className="text-2xl font-semibold">Settings</h1>
      </div>
      <div className="grid grid-cols-1 gap-6">
        <section className="card">
          <h2 className="text-lg font-medium mb-2 flex items-center gap-2"><BellIcon className="w-5 h-5 text-gray-600"/> Notifications</h2>
          <p className="text-sm text-gray-600">Configure email and in-app notifications (placeholder).</p>
        </section>
        <section className="card">
          <h2 className="text-lg font-medium mb-2 flex items-center gap-2"><ShieldCheckIcon className="w-5 h-5 text-gray-600"/> Privacy</h2>
          <p className="text-sm text-gray-600">Manage privacy preferences (placeholder).</p>
        </section>
        <section className="card">
          <h2 className="text-lg font-medium mb-2 flex items-center gap-2"><MoonIcon className="w-5 h-5 text-gray-600"/> Appearance</h2>
          <p className="text-sm text-gray-600">Theme selection and density (placeholder).</p>
        </section>
        <section className="card">
          <h2 className="text-lg font-medium mb-2 flex items-center gap-2"><GlobeAltIcon className="w-5 h-5 text-gray-600"/> Region & Time</h2>
          <p className="text-sm text-gray-600">Time zone and locale preferences (placeholder).</p>
        </section>
        <section className="card">
          <h2 className="text-lg font-medium mb-2 flex items-center gap-2"><LinkIcon className="w-5 h-5 text-gray-600"/> Connected Accounts</h2>
          <p className="text-sm text-gray-600">Connect social accounts in your Profile page.</p>
        </section>
        <section className="card">
          <h2 className="text-lg font-medium mb-2 flex items-center gap-2"><KeyIcon className="w-5 h-5 text-gray-600"/> Security</h2>
          <p className="text-sm text-gray-600">Password and 2FA (placeholder).</p>
        </section>
      </div>
    </div>
  )
}


