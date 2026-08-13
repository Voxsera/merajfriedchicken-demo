import React, { useState, useEffect } from 'react'
import { Settings, Save, Check } from 'lucide-react'
import { settingsService, type RestaurantSettings } from '../../services/settingsService'

export function AdminSettingsPage() {
  const [settings, setSettings] = useState<RestaurantSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [savedSuccess, setSavedSuccess] = useState(false)

  useEffect(() => {
    async function loadSettings() {
      setLoading(true)
      const data = await settingsService.getSettings()
      setSettings(data)
      setLoading(false)
    }

    loadSettings()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!settings) return

    await settingsService.updateSettings(settings)
    setSavedSuccess(true)
    setTimeout(() => {
      setSavedSuccess(false)
    }, 2000)
  }

  if (loading || !settings) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="h-96 rounded-2xl bg-white/5 animate-pulse" />
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 font-sans">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight flex items-center gap-3">
          <Settings className="h-7 w-7 text-[var(--color-red)]" />
          Restaurant Configuration & Settings
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Update restaurant brand details, phone contact, address, tax rate, and delivery fees.
        </p>
      </div>

      {savedSuccess && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30 p-4 text-xs font-black text-emerald-400">
          <Check className="h-5 w-5" /> Restaurant settings updated successfully!
        </div>
      )}

      {/* Settings Form */}
      <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-[#140909] p-6 space-y-6">
        
        {/* Basic Brand Info */}
        <div className="space-y-4">
          <h2 className="text-sm font-black uppercase text-amber-400 border-b border-white/10 pb-2">
            Restaurant Branding Details
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <div>
              <label className="block font-black uppercase text-slate-400 mb-1">Restaurant Name *</label>
              <input
                type="text"
                required
                value={settings.name}
                onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-black uppercase text-slate-400 mb-1">Logo Image URL</label>
              <input
                type="text"
                value={settings.logo}
                onChange={(e) => setSettings({ ...settings, logo: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block font-black uppercase text-slate-400 mb-1">Tagline & Description</label>
            <textarea
              rows={2}
              value={settings.description}
              onChange={(e) => setSettings({ ...settings, description: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
            />
          </div>
        </div>

        {/* Contact & Hours */}
        <div className="space-y-4 pt-2">
          <h2 className="text-sm font-black uppercase text-amber-400 border-b border-white/10 pb-2">
            Contact & Operations
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <div>
              <label className="block font-black uppercase text-slate-400 mb-1">Support Phone Number *</label>
              <input
                type="text"
                required
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-black uppercase text-slate-400 mb-1">Opening Hours</label>
              <input
                type="text"
                value={settings.openingHours}
                onChange={(e) => setSettings({ ...settings, openingHours: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block font-black uppercase text-slate-400 mb-1">Physical Address</label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
            />
          </div>
        </div>

        {/* Financial Rates */}
        <div className="space-y-4 pt-2">
          <h2 className="text-sm font-black uppercase text-amber-400 border-b border-white/10 pb-2">
            Pricing, Tax & Delivery Rates
          </h2>

          <div className="grid gap-4 sm:grid-cols-3 text-xs">
            <div>
              <label className="block font-black uppercase text-slate-400 mb-1">Tax Rate (GST %)</label>
              <input
                type="number"
                step="0.1"
                value={settings.taxRate}
                onChange={(e) => setSettings({ ...settings, taxRate: Number(e.target.value) })}
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-black uppercase text-slate-400 mb-1">Delivery Fee (₹)</label>
              <input
                type="number"
                value={settings.deliveryFee}
                onChange={(e) => setSettings({ ...settings, deliveryFee: Number(e.target.value) })}
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-black uppercase text-slate-400 mb-1">Packaging Fee (₹)</label>
              <input
                type="number"
                value={settings.packagingFee}
                onChange={(e) => setSettings({ ...settings, packagingFee: Number(e.target.value) })}
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="space-y-4 pt-2">
          <h2 className="text-sm font-black uppercase text-amber-400 border-b border-white/10 pb-2">
            Social Links
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <div>
              <label className="block font-black uppercase text-slate-400 mb-1">Instagram URL</label>
              <input
                type="text"
                value={settings.socialLinks.instagram}
                onChange={(e) => setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, instagram: e.target.value }
                })}
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-black uppercase text-slate-400 mb-1">WhatsApp Number / Link</label>
              <input
                type="text"
                value={settings.socialLinks.whatsapp}
                onChange={(e) => setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, whatsapp: e.target.value }
                })}
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-red)] to-red-700 py-3.5 text-sm font-black uppercase text-white shadow-lg hover:brightness-110"
        >
          <Save className="h-4 w-4" /> Save Settings
        </button>

      </form>

    </div>
  )
}
