import { create } from 'zustand';
import { Plant, Tap, CreatePlantRequest, PlantStatus } from '@/types';
import { mockPlants } from '@/data';
import { generateId } from '@/lib/utils';

interface PlantState {
  plants: Plant[];
  selectedPlant: Plant | null;
  
  // Actions
  getPlantById: (id: string) => Plant | undefined;
  getPlantsByManager: (managerId: string) => Plant[];
  getPlantsByStatus: (status: PlantStatus) => Plant[];
  searchPlants: (query: string) => Plant[];
  selectPlant: (plant: Plant | null) => void;
  createPlant: (request: CreatePlantRequest, managerId: string) => Plant;
  updatePlantStatus: (plantId: string, status: PlantStatus, approvedBy?: string) => void;
  updateTapStatus: (plantId: string, tapId: string, status: Tap['status']) => void;
  addTap: (plantId: string) => void;
  removeTap: (plantId: string, tapId: string) => void;
}

const generateQRCode = (plantId: string, tapId: string) => {
  return JSON.stringify({ plantId, tapId, type: 'smartflow-tap' });
};

export const usePlantStore = create<PlantState>((set, get) => ({
  plants: mockPlants,
  selectedPlant: null,

  getPlantById: (id: string) => {
    return get().plants.find(plant => plant.id === id);
  },

  getPlantsByManager: (managerId: string) => {
    return get().plants.filter(plant => plant.managerId === managerId);
  },

  getPlantsByStatus: (status: PlantStatus) => {
    return get().plants.filter(plant => plant.status === status);
  },

  searchPlants: (query: string) => {
    const lowerQuery = query.toLowerCase();
    return get().plants.filter(
      plant =>
        plant.status === 'operational' &&
        (plant.name.toLowerCase().includes(lowerQuery) ||
          plant.location.city.toLowerCase().includes(lowerQuery) ||
          plant.location.area.toLowerCase().includes(lowerQuery) ||
          plant.location.address.toLowerCase().includes(lowerQuery))
    );
  },

  selectPlant: (plant: Plant | null) => {
    set({ selectedPlant: plant });
  },

  createPlant: (request: CreatePlantRequest, managerId: string) => {
    const plantId = generateId('plant');
    
    const taps: Tap[] = Array.from({ length: request.numberOfTaps }, (_, index) => {
      const tapId = `${plantId}-tap-${String(index + 1).padStart(2, '0')}`;
      return {
        id: tapId,
        plantId,
        tapNumber: index + 1,
        status: 'available',
        waterType: request.pricing[index % request.pricing.length]?.waterType || 'filtered',
        maxBottlesPerTransaction: 10,
        maxGallonsPerTransaction: 5,
        dailyLimit: 100,
        todayUsage: 0,
        totalUsage: 0,
        qrCode: generateQRCode(plantId, tapId),
        createdAt: new Date().toISOString(),
      };
    });

    const newPlant: Plant = {
      id: plantId,
      name: request.name,
      managerId,
      status: 'pending',
      location: request.location,
      pricing: request.pricing,
      taps,
      operatingHours: request.operatingHours,
      totalTransactions: 0,
      totalRevenue: 0,
      totalWaterDispensed: 0,
      description: request.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    set(state => ({
      plants: [...state.plants, newPlant],
    }));

    return newPlant;
  },

  updatePlantStatus: (plantId: string, status: PlantStatus, approvedBy?: string) => {
    set(state => ({
      plants: state.plants.map(plant =>
        plant.id === plantId
          ? {
              ...plant,
              status,
              updatedAt: new Date().toISOString(),
              ...(status === 'approved' || status === 'operational'
                ? { approvedAt: new Date().toISOString(), approvedBy }
                : {}),
            }
          : plant
      ),
    }));
  },

  updateTapStatus: (plantId: string, tapId: string, status: Tap['status']) => {
    set(state => ({
      plants: state.plants.map(plant =>
        plant.id === plantId
          ? {
              ...plant,
              taps: plant.taps.map(tap =>
                tap.id === tapId ? { ...tap, status } : tap
              ),
              updatedAt: new Date().toISOString(),
            }
          : plant
      ),
    }));
  },

  addTap: (plantId: string) => {
    set(state => ({
      plants: state.plants.map(plant => {
        if (plant.id !== plantId) return plant;
        
        const tapNumber = plant.taps.length + 1;
        const tapId = `${plantId}-tap-${String(tapNumber).padStart(2, '0')}`;
        
        const newTap: Tap = {
          id: tapId,
          plantId,
          tapNumber,
          status: 'available',
          waterType: 'filtered',
          maxBottlesPerTransaction: 10,
          maxGallonsPerTransaction: 5,
          dailyLimit: 100,
          todayUsage: 0,
          totalUsage: 0,
          qrCode: generateQRCode(plantId, tapId),
          createdAt: new Date().toISOString(),
        };

        return {
          ...plant,
          taps: [...plant.taps, newTap],
          updatedAt: new Date().toISOString(),
        };
      }),
    }));
  },

  removeTap: (plantId: string, tapId: string) => {
    set(state => ({
      plants: state.plants.map(plant =>
        plant.id === plantId
          ? {
              ...plant,
              taps: plant.taps.filter(tap => tap.id !== tapId),
              updatedAt: new Date().toISOString(),
            }
          : plant
      ),
    }));
  },
}));
