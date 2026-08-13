import React, { useState, useEffect } from 'react'
import { QrCode, ExternalLink, Trash2, Flame, Eye, ShoppingBag } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { qrService, type QRCodeItem } from '../../services/qrService'

export function AdminQRPage() {
  const [qrCodes, setQrCodes] = useState<QRCodeItem[]>([])

  const [codeName, setCodeName] = useState('')
  const [campaignSource, setCampaignSource] = useState('')
  const [activeQRModal, setActiveQRModal] = useState<QRCodeItem | null>(null)

  const loadQRCodes = async () => {
    const data = await qrService.getQRCodes()
    setQrCodes(data)
  }

  useEffect(() => {
    loadQRCodes()
  }, [])

  const handleCreateQR = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!codeName || !campaignSource) return

    await qrService.createQRCode(codeName, campaignSource)
    setCodeName('')
    setCampaignSource('')
    await loadQRCodes()
  }

  const handleDeleteQR = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this QR Code campaign?')) {
      await qrService.deleteQRCode(id)
      await loadQRCodes()
    }
  }

  return (
    <div className="space-y-8 font-sans">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight flex items-center gap-3">
          <QrCode className="h-7 w-7 text-[var(--color-red)]" />
          QR Code Ordering & Table Campaign Manager
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Generate contactless digital menu QR codes for dining tables, flyers, and marketing.
        </p>
      </div>

      {/* Primary Menu QR & Campaign Creator Form */}
      <div className="grid gap-6 lg:grid-cols-12">
        
        {/* Main Digital Menu QR Display Card */}
        <div className="lg:col-span-5 rounded-3xl border border-amber-500/30 bg-[#140909] p-6 space-y-6 flex flex-col items-center text-center">
          <div className="space-y-1">
            <span className="inline-block rounded-md bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-black uppercase text-amber-400">
              Primary Storefront QR
            </span>
            <h2 className="text-xl font-black uppercase text-white">Main Digital Menu QR</h2>
            <p className="text-xs text-slate-400">Scan to open online menu</p>
          </div>

          <div className="p-4 rounded-2xl bg-white border-4 border-amber-400/30 shadow-2xl">
            <QRCodeSVG
              value={`${window.location.origin}/menu`}
              size={180}
              level="H"
              includeMargin={true}
            />
          </div>

          <div className="text-xs text-amber-300 font-extrabold truncate max-w-full px-4">
            {window.location.origin}/menu
          </div>

          <a
            href="/menu"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-red)] px-5 py-2.5 text-xs font-black uppercase text-white shadow-lg hover:brightness-110"
          >
            <ExternalLink className="h-4 w-4" /> Open Menu URL
          </a>
        </div>

        {/* Generate New Campaign QR Form */}
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#140909] p-6 space-y-5">
          <h2 className="text-lg font-black uppercase text-white flex items-center gap-2">
            <Flame className="h-5 w-5 text-amber-400" />
            Generate New Table / Campaign QR Code
          </h2>

          <form onSubmit={handleCreateQR} className="space-y-4 text-xs">
            <div>
              <label className="block font-black uppercase text-slate-400 mb-1.5">
                Campaign / Table Name *
              </label>
              <input
                type="text"
                required
                value={codeName}
                onChange={(e) => setCodeName(e.target.value)}
                placeholder="e.g. Table #05 Standee or Instagram Bio"
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-black uppercase text-slate-400 mb-1.5">
                Campaign Source Tag *
              </label>
              <input
                type="text"
                required
                value={campaignSource}
                onChange={(e) => setCampaignSource(e.target.value)}
                placeholder="e.g. table-05 or insta-promo"
                className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white focus:outline-none"
              />
              <p className="text-[10px] text-slate-500 mt-1">
                Generates tracking URL: <code className="text-amber-300">{window.location.origin}/menu?source=...</code>
              </p>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[var(--color-red)] to-red-700 py-3.5 text-xs font-black uppercase text-white shadow-lg hover:brightness-110"
            >
              Generate Campaign QR Code
            </button>
          </form>
        </div>

      </div>

      {/* Campaigns Table & Performance */}
      <div className="space-y-4">
        <h2 className="text-lg font-black uppercase text-white">Active QR Code Campaigns & Scan Analytics</h2>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#140909]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-white/5 text-[10px] uppercase font-black text-slate-400">
              <tr>
                <th className="p-4">Campaign Name</th>
                <th className="p-4">Target URL</th>
                <th className="p-4">Total Scans</th>
                <th className="p-4">Orders Placed</th>
                <th className="p-4">Conversion Rate</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {qrCodes.map((qr) => (
                <tr key={qr.id} className="hover:bg-white/5 transition">
                  <td className="p-4 font-black text-white">{qr.codeName}</td>
                  <td className="p-4">
                    <a href={qr.targetUrl} target="_blank" rel="noreferrer" className="text-amber-400 hover:underline">
                      {qr.targetUrl}
                    </a>
                  </td>
                  <td className="p-4 font-bold text-slate-300">
                    <span className="inline-flex items-center gap-1">
                      <Eye className="h-3.5 w-3.5 text-blue-400" />
                      {qr.totalScans}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-slate-300">
                    <span className="inline-flex items-center gap-1">
                      <ShoppingBag className="h-3.5 w-3.5 text-amber-400" />
                      {qr.totalOrders}
                    </span>
                  </td>
                  <td className="p-4 font-black text-emerald-400">{qr.conversionRate}%</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setActiveQRModal(qr)}
                        className="rounded-lg bg-white/10 px-3 py-1.5 font-bold text-white hover:bg-white/20"
                      >
                        View QR
                      </button>
                      <button
                        onClick={() => handleDeleteQR(qr.id)}
                        className="rounded-lg bg-red-500/20 px-2.5 py-1.5 font-bold text-red-400 hover:bg-red-500/30"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* QR Display Modal */}
      {activeQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-sm rounded-3xl border border-white/10 bg-[#140909] p-6 text-center space-y-5 text-white">
            <h3 className="font-black text-lg uppercase">{activeQRModal.codeName}</h3>
            
            <div className="p-4 rounded-2xl bg-white mx-auto inline-block border-2 border-amber-400">
              <QRCodeSVG value={activeQRModal.targetUrl} size={200} level="H" includeMargin={true} />
            </div>

            <p className="text-xs text-amber-300 font-mono break-all">{activeQRModal.targetUrl}</p>

            <button
              onClick={() => setActiveQRModal(null)}
              className="w-full rounded-xl bg-white/10 py-2.5 text-xs font-black uppercase text-white hover:bg-white/20"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  )
}
