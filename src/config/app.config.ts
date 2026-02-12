// Central configuration file for the entire application
// All app-wide constants should be defined here

export const APP_CONFIG = {
  // App Identity
  name: 'SmartFlow',
  shortName: 'SmartFlow',
  description: 'Smart Water Filter Plant Management System',
  version: '1.0.0',

  // Theme
  theme: {
    primaryColor: '#0ea5e9', // sky-500
    secondaryColor: '#06b6d4', // cyan-500
    accentColor: '#22c55e', // green-500
  },

  // Currency
  currency: {
    symbol: 'Rs.',
    code: 'PKR',
    name: 'Pakistani Rupee',
  },

  // Water Units
  waterUnits: {
    bottle: {
      name: 'Bottle',
      volume: 0.5, // liters
      pluralName: 'Bottles',
    },
    gallon: {
      name: 'Gallon',
      volume: 19, // liters
      pluralName: 'Gallons',
    },
  },

  // Tap Limits
  defaultTapLimits: {
    maxBottlesPerTransaction: 10,
    maxGallonsPerTransaction: 5,
    dailyLimit: 100, // liters per user
  },

  // Transaction
  transaction: {
    minAmount: 10,
    maxAmount: 5000,
  },

  // PWA
  pwa: {
    themeColor: '#0ea5e9',
    backgroundColor: '#ffffff',
  },

  // API (for future integration)
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || '/api',
    timeout: 10000,
  },

  // Feature Flags
  features: {
    enableQRScanning: true,
    enableNotifications: true,
    enableOfflineMode: true,
  },
} as const;

export type AppConfig = typeof APP_CONFIG;
