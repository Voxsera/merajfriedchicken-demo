export type RestaurantSettings = {
  name: string
  logo: string
  description: string
  phone: string
  address: string
  openingHours: string
  socialLinks: {
    instagram: string
    facebook: string
    whatsapp: string
  }
  taxRate: number
  deliveryFee: number
  packagingFee: number
}

const SETTINGS_KEY = 'mfc_restaurant_settings_v1'

const defaultSettings: RestaurantSettings = {
  name: 'Miraj Fried Chicken',
  logo: '/images/logo.png',
  description: 'Golden, extra crispy signature fried chicken & burgers in Kishan Bagh, Hyderabad.',
  phone: '+91 98765 43210',
  address: 'Main Road, Kishan Bagh, Hyderabad, Telangana 500064',
  openingHours: '11:00 AM - 11:30 PM',
  socialLinks: {
    instagram: 'https://instagram.com/mirajfriedchicken',
    facebook: 'https://facebook.com/mirajfriedchicken',
    whatsapp: 'https://wa.me/919876543210',
  },
  taxRate: 5.0,
  deliveryFee: 35.0,
  packagingFee: 15.0,
}

export const settingsService = {
  async getSettings(): Promise<RestaurantSettings> {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY)
      return saved ? JSON.parse(saved) : defaultSettings
    } catch {
      return defaultSettings
    }
  },

  async updateSettings(newSettings: Partial<RestaurantSettings>): Promise<RestaurantSettings> {
    const current = await this.getSettings()
    const updated = {
      ...current,
      ...newSettings,
      socialLinks: {
        ...current.socialLinks,
        ...(newSettings.socialLinks || {}),
      },
    }

    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated))
    } catch (err) {
      console.error('Failed to save settings:', err)
    }

    return updated
  },
}
