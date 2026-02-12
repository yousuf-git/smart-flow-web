import { Plant, Tap } from '@/types';

// Helper to generate tap QR codes
const generateQRCode = (plantId: string, tapId: string) => {
  return JSON.stringify({ plantId, tapId, type: 'smartflow-tap' });
};

// Generate taps for a plant
const generateTaps = (
  plantId: string,
  count: number,
  waterTypes: ('filtered' | 'mineral' | 'alkaline')[] = ['filtered']
): Tap[] => {
  return Array.from({ length: count }, (_, index) => {
    const tapId = `${plantId}-tap-${String(index + 1).padStart(2, '0')}`;
    const waterType = waterTypes[index % waterTypes.length];
    return {
      id: tapId,
      plantId,
      tapNumber: index + 1,
      status: index === 2 ? 'maintenance' : index === 5 ? 'offline' : 'available',
      waterType,
      maxBottlesPerTransaction: 10,
      maxGallonsPerTransaction: 5,
      dailyLimit: 100,
      todayUsage: Math.floor(Math.random() * 50),
      totalUsage: Math.floor(Math.random() * 5000) + 1000,
      qrCode: generateQRCode(plantId, tapId),
      lastMaintenanceDate: '2025-01-15T00:00:00Z',
      createdAt: '2024-06-01T00:00:00Z',
    };
  });
};

export const mockPlants: Plant[] = [
  {
    id: 'plant-001',
    name: 'Gulberg Water Station',
    managerId: 'manager-001',
    status: 'operational',
    location: {
      country: 'Pakistan',
      city: 'Lahore',
      area: 'Gulberg III',
      address: '45-B Main Boulevard, Gulberg III',
      latitude: 31.5204,
      longitude: 74.3587,
    },
    pricing: [
      {
        waterType: 'filtered',
        pricePerLiter: 2,
        pricePerBottle: 10,
        pricePerGallon: 40,
      },
      {
        waterType: 'mineral',
        pricePerLiter: 5,
        pricePerBottle: 25,
        pricePerGallon: 100,
      },
    ],
    taps: generateTaps('plant-001', 6, ['filtered', 'mineral']),
    operatingHours: {
      open: '06:00',
      close: '23:00',
    },
    totalTransactions: 1250,
    totalRevenue: 187500,
    totalWaterDispensed: 12500,
    description: 'Premium water station in the heart of Gulberg with filtered and mineral water options.',
    imageUrl: '/plants/gulberg-station.jpg',
    createdAt: '2024-03-15T00:00:00Z',
    updatedAt: '2025-01-20T00:00:00Z',
    approvedAt: '2024-03-20T00:00:00Z',
    approvedBy: 'admin-001',
  },
  {
    id: 'plant-002',
    name: 'DHA Phase 5 Water Point',
    managerId: 'manager-002',
    status: 'operational',
    location: {
      country: 'Pakistan',
      city: 'Lahore',
      area: 'DHA Phase 5',
      address: 'Commercial Area, Sector C, DHA Phase 5',
      latitude: 31.4697,
      longitude: 74.4089,
    },
    pricing: [
      {
        waterType: 'filtered',
        pricePerLiter: 2,
        pricePerBottle: 10,
        pricePerGallon: 38,
      },
      {
        waterType: 'alkaline',
        pricePerLiter: 8,
        pricePerBottle: 40,
        pricePerGallon: 150,
      },
    ],
    taps: generateTaps('plant-002', 8, ['filtered', 'filtered', 'alkaline']),
    operatingHours: {
      open: '07:00',
      close: '22:00',
    },
    totalTransactions: 980,
    totalRevenue: 156800,
    totalWaterDispensed: 9800,
    description: 'Modern water station offering premium alkaline water alongside regular filtered water.',
    imageUrl: '/plants/dha-station.jpg',
    createdAt: '2024-05-10T00:00:00Z',
    updatedAt: '2025-01-18T00:00:00Z',
    approvedAt: '2024-05-15T00:00:00Z',
    approvedBy: 'admin-001',
  },
  {
    id: 'plant-003',
    name: 'Model Town Central',
    managerId: 'manager-001',
    status: 'operational',
    location: {
      country: 'Pakistan',
      city: 'Lahore',
      area: 'Model Town',
      address: 'Block Q, Model Town Extension',
      latitude: 31.4826,
      longitude: 74.3239,
    },
    pricing: [
      {
        waterType: 'filtered',
        pricePerLiter: 1.5,
        pricePerBottle: 8,
        pricePerGallon: 30,
      },
    ],
    taps: generateTaps('plant-003', 4, ['filtered']),
    operatingHours: {
      open: '08:00',
      close: '21:00',
    },
    totalTransactions: 2100,
    totalRevenue: 168000,
    totalWaterDispensed: 21000,
    description: 'Affordable filtered water for the Model Town community.',
    imageUrl: '/plants/model-town-station.jpg',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2025-01-22T00:00:00Z',
    approvedAt: '2024-01-25T00:00:00Z',
    approvedBy: 'admin-001',
  },
  {
    id: 'plant-004',
    name: 'Johar Town Water Hub',
    managerId: 'manager-001',
    status: 'pending',
    location: {
      country: 'Pakistan',
      city: 'Lahore',
      area: 'Johar Town',
      address: 'G-1 Market, Johar Town Phase 2',
      latitude: 31.4688,
      longitude: 74.2695,
    },
    pricing: [
      {
        waterType: 'filtered',
        pricePerLiter: 2,
        pricePerBottle: 10,
        pricePerGallon: 40,
      },
      {
        waterType: 'mineral',
        pricePerLiter: 4,
        pricePerBottle: 20,
        pricePerGallon: 80,
      },
    ],
    taps: generateTaps('plant-004', 6, ['filtered', 'mineral']),
    operatingHours: {
      open: '06:00',
      close: '23:00',
    },
    totalTransactions: 0,
    totalRevenue: 0,
    totalWaterDispensed: 0,
    description: 'New water hub serving the growing Johar Town community.',
    imageUrl: '/plants/johar-town-station.jpg',
    createdAt: '2025-01-10T00:00:00Z',
    updatedAt: '2025-01-10T00:00:00Z',
  },
  {
    id: 'plant-005',
    name: 'Bahria Town Aqua Center',
    managerId: 'manager-002',
    status: 'pending',
    location: {
      country: 'Pakistan',
      city: 'Lahore',
      area: 'Bahria Town',
      address: 'Sector E, Commercial Area',
      latitude: 31.3629,
      longitude: 74.1789,
    },
    pricing: [
      {
        waterType: 'filtered',
        pricePerLiter: 2.5,
        pricePerBottle: 12,
        pricePerGallon: 48,
      },
      {
        waterType: 'mineral',
        pricePerLiter: 6,
        pricePerBottle: 30,
        pricePerGallon: 120,
      },
      {
        waterType: 'alkaline',
        pricePerLiter: 10,
        pricePerBottle: 50,
        pricePerGallon: 190,
      },
    ],
    taps: generateTaps('plant-005', 10, ['filtered', 'mineral', 'alkaline']),
    operatingHours: {
      open: '05:00',
      close: '00:00',
    },
    totalTransactions: 0,
    totalRevenue: 0,
    totalWaterDispensed: 0,
    description: 'Premium water center with all three water types for Bahria Town residents.',
    createdAt: '2025-01-15T00:00:00Z',
    updatedAt: '2025-01-15T00:00:00Z',
  },
  {
    id: 'plant-006',
    name: 'Township Water Station',
    managerId: 'manager-001',
    status: 'maintenance',
    location: {
      country: 'Pakistan',
      city: 'Lahore',
      area: 'Township',
      address: 'Sector B2, Township',
      latitude: 31.4504,
      longitude: 74.3012,
    },
    pricing: [
      {
        waterType: 'filtered',
        pricePerLiter: 1.5,
        pricePerBottle: 8,
        pricePerGallon: 30,
      },
    ],
    taps: generateTaps('plant-006', 4, ['filtered']),
    operatingHours: {
      open: '07:00',
      close: '21:00',
    },
    totalTransactions: 850,
    totalRevenue: 68000,
    totalWaterDispensed: 8500,
    description: 'Community water station currently under maintenance.',
    createdAt: '2024-04-01T00:00:00Z',
    updatedAt: '2025-01-25T00:00:00Z',
    approvedAt: '2024-04-05T00:00:00Z',
    approvedBy: 'admin-001',
  },
];

// Get plant by ID
export const getPlantById = (id: string): Plant | undefined => {
  return mockPlants.find(plant => plant.id === id);
};

// Get tap by QR code data
export const getTapByQRCode = (qrData: string): { plant: Plant; tap: Tap } | null => {
  try {
    // Trim whitespace
    const trimmedData = qrData.trim();
    
    // Try to parse as JSON
    let data: any;
    try {
      data = JSON.parse(trimmedData);
    } catch {
      // If JSON parsing fails, try other formats
      // Support plain plantId-tapId format
      if (trimmedData.includes('-tap-')) {
        const parts = trimmedData.split('|');
        data = {
          plantId: parts[0],
          tapId: trimmedData,
        };
      } else {
        return null;
      }
    }

    // Validate required fields (type is optional for flexibility)
    if (!data.plantId || !data.tapId) {
      console.warn('QR code missing plantId or tapId:', data);
      return null;
    }

    // Find plant
    const plant = mockPlants.find(p => p.id === data.plantId);
    if (!plant) {
      console.warn('Plant not found for plantId:', data.plantId);
      return null;
    }
    
    // Find tap
    const tap = plant.taps.find(t => t.id === data.tapId);
    if (!tap) {
      console.warn('Tap not found for tapId:', data.tapId, 'in plant:', data.plantId);
      return null;
    }
    
    return { plant, tap };
  } catch (error) {
    console.error('Error parsing QR code:', error);
    return null;
  }
};

// Get plants by manager
export const getPlantsByManager = (managerId: string): Plant[] => {
  return mockPlants.filter(plant => plant.managerId === managerId);
};

// Get plants by status
export const getPlantsByStatus = (status: Plant['status']): Plant[] => {
  return mockPlants.filter(plant => plant.status === status);
};

// Search plants by location
export const searchPlants = (query: string): Plant[] => {
  const lowerQuery = query.toLowerCase();
  return mockPlants.filter(
    plant =>
      plant.status === 'operational' &&
      (plant.name.toLowerCase().includes(lowerQuery) ||
        plant.location.city.toLowerCase().includes(lowerQuery) ||
        plant.location.area.toLowerCase().includes(lowerQuery) ||
        plant.location.address.toLowerCase().includes(lowerQuery))
  );
};
