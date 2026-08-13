export type QRCodeItem = {
  id: string
  codeName: string
  campaignSource: string
  targetUrl: string
  totalScans: number
  totalOrders: number
  conversionRate: number
  createdAt: string
}

const QR_STORAGE_KEY = 'mfc_qr_codes_v1'

const initialQRCodes: QRCodeItem[] = [
  {
    id: 'qr_primary_menu',
    codeName: 'Main Digital Menu',
    campaignSource: 'main-menu',
    targetUrl: `${window.location.origin}/menu`,
    totalScans: 482,
    totalOrders: 146,
    conversionRate: 30.3,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'qr_table_01',
    codeName: 'Table #1 Sticker',
    campaignSource: 'table-01',
    targetUrl: `${window.location.origin}/menu?source=table-01`,
    totalScans: 94,
    totalOrders: 38,
    conversionRate: 40.4,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'qr_table_02',
    codeName: 'Table #2 Sticker',
    campaignSource: 'table-02',
    targetUrl: `${window.location.origin}/menu?source=table-02`,
    totalScans: 87,
    totalOrders: 31,
    conversionRate: 35.6,
    createdAt: new Date().toISOString(),
  },
]

function getStoredQRCodes(): QRCodeItem[] {
  try {
    const saved = localStorage.getItem(QR_STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialQRCodes
  } catch {
    return initialQRCodes
  }
}

function saveStoredQRCodes(codes: QRCodeItem[]) {
  try {
    localStorage.setItem(QR_STORAGE_KEY, JSON.stringify(codes))
  } catch (err) {
    console.error('Failed to save QR codes:', err)
  }
}

export const qrService = {
  async getQRCodes(): Promise<QRCodeItem[]> {
    return getStoredQRCodes()
  },

  async createQRCode(codeName: string, campaignSource: string): Promise<QRCodeItem> {
    const codes = getStoredQRCodes()
    const cleanSource = campaignSource.trim().toLowerCase().replace(/\s+/g, '-')
    const baseUrl = window.location.origin

    const newCode: QRCodeItem = {
      id: 'qr_' + Math.random().toString(36).substring(2, 8),
      codeName: codeName.trim(),
      campaignSource: cleanSource,
      targetUrl: `${baseUrl}/menu?source=${cleanSource}`,
      totalScans: 0,
      totalOrders: 0,
      conversionRate: 0,
      createdAt: new Date().toISOString(),
    }

    codes.unshift(newCode)
    saveStoredQRCodes(codes)
    return newCode
  },

  async deleteQRCode(id: string): Promise<boolean> {
    let codes = getStoredQRCodes()
    codes = codes.filter((c) => c.id !== id)
    saveStoredQRCodes(codes)
    return true
  },
}
