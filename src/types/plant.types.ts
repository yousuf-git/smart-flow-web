// Plant status
export type PlantStatus = 'pending' | 'approved' | 'rejected' | 'operational' | 'offline' | 'maintenance';

// Tap status
export type TapStatus = 'available' | 'busy' | 'maintenance' | 'offline';

// Water type
export type WaterType = 'normal' | 'filtered' | 'mineral' | 'alkaline' | 'sparkling';

// Location
export interface Location {
  country: string;
  city: string;
  area: string;
  address: string;
  latitude?: number;
  longitude?: number;
}

// Pricing per water type
export interface Pricing {
  waterType: WaterType;
  pricePerLiter: number;
  pricePerBottle: number;
  pricePerGallon: number;
}

// Tap
export interface Tap {
  id: string;
  plantId: string;
  tapNumber: number;
  status: TapStatus;
  waterType: WaterType;
  // Limits
  maxBottlesPerTransaction: number;
  maxGallonsPerTransaction: number;
  dailyLimit: number;
  // Current usage
  todayUsage: number;
  totalUsage: number;
  // QR Code
  qrCode: string;
  lastMaintenanceDate?: string;
  createdAt: string;
}

// Plant
export interface Plant {
  id: string;
  name: string;
  managerId: string;
  status: PlantStatus;
  location: Location;
  pricing: Pricing[];
  taps: Tap[];
  // Operating hours
  operatingHours: {
    open: string; // "08:00"
    close: string; // "22:00"
  };
  // Stats
  totalTransactions: number;
  totalRevenue: number;
  totalWaterDispensed: number; // liters
  // Metadata
  description?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
  approvedBy?: string;
}

// Plant creation request
export interface CreatePlantRequest {
  name: string;
  location: Location;
  pricing: Pricing[];
  operatingHours: {
    open: string;
    close: string;
  };
  description?: string;
  numberOfTaps: number;
}
