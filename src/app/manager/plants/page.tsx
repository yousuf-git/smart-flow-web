'use client';

import { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  QrCode,
  Droplets,
  Settings,
  Pencil,
  Power,
  PowerOff,
  Eye
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';
import { EmptyState } from '@/components/shared/empty-state';
import { StatusBadge } from '@/components/shared/status-badge';
import { TapCard } from '@/components/features/plant-card';
import { usePlantStore } from '@/stores/plant.store';
import { useAuthStore } from '@/stores/auth.store';
import { Plant, Tap, WaterType } from '@/types';
import { formatDate } from '@/lib/utils';
import { APP_CONFIG } from '@/config';

export default function ManagerPlantsPage() {
  const { plants, updatePlantStatus, addTap, updateTapStatus } = usePlantStore();
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [showQRDialog, setShowQRDialog] = useState(false);
  const [selectedTap, setSelectedTap] = useState<Tap | null>(null);
  const [showAddTapDialog, setShowAddTapDialog] = useState(false);

  // Form state for new tap
  const [tapFormData, setTapFormData] = useState({
    waterType: 'normal' as WaterType,
    maxGallonsPerTransaction: '5',
    maxBottlesPerTransaction: '10',
  });

  // Filter plants managed by this manager
  const managedPlants = useMemo(() => {
    let result = plants.filter(p => p.managerId === user?.id || !p.managerId);
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.location.area.toLowerCase().includes(query)
      );
    }
    
    return result;
  }, [plants, user?.id, searchQuery]);

  const handleTogglePlantStatus = (plant: Plant) => {
    const newStatus = plant.status === 'operational' ? 'maintenance' : 'operational';
    updatePlantStatus(plant.id, newStatus);
  };

  const handleToggleTapStatus = (plantId: string, tapId: string) => {
    const plant = plants.find(p => p.id === plantId);
    const tap = plant?.taps.find(t => t.id === tapId);
    if (tap) {
      const newStatus = tap.status === 'available' ? 'maintenance' : 'available';
      updateTapStatus(plantId, tapId, newStatus);
    }
  };

  const handleShowQR = (plant: Plant, tap: Tap) => {
    setSelectedPlant(plant);
    setSelectedTap(tap);
    setShowQRDialog(true);
  };

  const handleAddTap = () => {
    if (!selectedPlant) return;
    
    addTap(selectedPlant.id);
    
    setShowAddTapDialog(false);
    setTapFormData({
      waterType: 'normal',
      maxGallonsPerTransaction: '5',
      maxBottlesPerTransaction: '10',
    });
  };

  const qrValue = selectedTap 
    ? JSON.stringify({ plantId: selectedPlant?.id, tapId: selectedTap.id })
    : '';

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <FadeIn>
        <div>
          <h1 className="text-2xl font-bold">Plants Management</h1>
          <p className="text-muted-foreground">
            Manage your assigned water plants and taps
          </p>
        </div>
      </FadeIn>

      {/* Search */}
      <FadeIn delay={0.1}>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search plants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </FadeIn>

      {/* Plants Grid */}
      {managedPlants.length === 0 ? (
        <EmptyState
          icon={<Droplets className="h-12 w-12" />}
          title="No plants found"
          description="You don't have any plants assigned yet"
        />
      ) : (
        <StaggerContainer staggerDelay={0.05} className="space-y-6">
          {managedPlants.map((plant) => (
            <StaggerItem key={plant.id}>
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-sky-100">
                        <Droplets className="h-6 w-6 text-sky-600" />
                      </div>
                      <div>
                        <CardTitle>{plant.name}</CardTitle>
                        <CardDescription>
                          {plant.location.area}, {plant.location.city}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={plant.status} />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleTogglePlantStatus(plant)}
                      >
                        {plant.status === 'operational' ? (
                          <>
                            <PowerOff className="h-4 w-4 mr-2" />
                            Maintenance
                          </>
                        ) : (
                          <>
                            <Power className="h-4 w-4 mr-2" />
                            Activate
                          </>
                        )}
                      </Button>
                      <Button
                        variant="gradient"
                        size="sm"
                        onClick={() => { setSelectedPlant(plant); setShowAddTapDialog(true); }}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Tap
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-medium mb-3">
                    Taps ({plant.taps.length})
                  </h4>
                  
                  {plant.taps.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-4 text-center">
                      No taps configured. Add your first tap to start.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {plant.taps.map((tap) => {
                        const pricing = plant.pricing.find(p => p.waterType === tap.waterType);
                        return (
                          <Card key={tap.id} className="relative">
                            <CardContent className="p-4">
                              <div className="flex justify-between items-start mb-3">
                                <div>
                                  <Badge variant="outline" className="capitalize mb-2">
                                    {tap.waterType}
                                  </Badge>
                                  <p className="text-sm text-muted-foreground">
                                    Tap {tap.tapNumber}
                                  </p>
                                </div>
                                <StatusBadge status={tap.status} size="sm" />
                              </div>
                              
                              <div className="space-y-1 text-sm mb-4">
                                <p>Max: {tap.maxGallonsPerTransaction} gallons</p>
                                <p>Or: {tap.maxBottlesPerTransaction} bottles</p>
                              </div>

                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="flex-1"
                                  onClick={() => handleShowQR(plant, tap)}
                                >
                                  <QrCode className="h-4 w-4 mr-1" />
                                  QR
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleToggleTapStatus(plant.id, tap.id)}
                                >
                                  {tap.status === 'available' ? (
                                    <PowerOff className="h-4 w-4" />
                                  ) : (
                                    <Power className="h-4 w-4" />
                                  )}
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}

      {/* QR Code Dialog */}
      <Dialog open={showQRDialog} onOpenChange={setShowQRDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Tap QR Code</DialogTitle>
            <DialogDescription>
              {selectedPlant?.name} - Tap {selectedTap?.tapNumber} ({selectedTap?.waterType})
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center py-6">
            <div className="p-4 bg-white rounded-xl shadow-sm">
              <QRCodeSVG 
                value={qrValue}
                size={200}
                level="H"
                includeMargin
              />
            </div>
            <p className="text-xs text-muted-foreground mt-4 text-center">
              Scan this QR code to dispense water from this tap
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowQRDialog(false)}>
              Close
            </Button>
            <Button variant="gradient" onClick={() => {
              // In a real app, this would download/print the QR
              window.print();
            }}>
              Print QR
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Tap Dialog */}
      <Dialog open={showAddTapDialog} onOpenChange={setShowAddTapDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Tap</DialogTitle>
            <DialogDescription>
              Add a new tap to {selectedPlant?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Water Type</Label>
              <Select 
                value={tapFormData.waterType} 
                onValueChange={(v) => setTapFormData({ ...tapFormData, waterType: v as WaterType })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select water type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="mineral">Mineral</SelectItem>
                  <SelectItem value="alkaline">Alkaline</SelectItem>
                  <SelectItem value="sparkling">Sparkling</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Max Gallons per Transaction</Label>
              <Input
                type="number"
                value={tapFormData.maxGallonsPerTransaction}
                onChange={(e) => setTapFormData({ ...tapFormData, maxGallonsPerTransaction: e.target.value })}
              />
            </div>
            <div>
              <Label>Max Bottles per Transaction</Label>
              <Input
                type="number"
                value={tapFormData.maxBottlesPerTransaction}
                onChange={(e) => setTapFormData({ ...tapFormData, maxBottlesPerTransaction: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddTapDialog(false)}>
              Cancel
            </Button>
            <Button variant="gradient" onClick={handleAddTap}>
              Add Tap
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
