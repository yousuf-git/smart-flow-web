'use client';

import { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  MoreHorizontal,
  MapPin,
  Droplets,
  Pencil,
  Trash2,
  Power,
  PowerOff,
  Eye,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';
import { EmptyState } from '@/components/shared/empty-state';
import { StatusBadge } from '@/components/shared/status-badge';
import { usePlantStore } from '@/stores/plant.store';
import { Plant, PlantStatus } from '@/types';
import { formatDate } from '@/lib/utils';

export default function AdminPlantsPage() {
  const { plants, createPlant, updatePlantStatus } = usePlantStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingPlant, setEditingPlant] = useState<Plant | null>(null);
  const [deletingPlant, setDeletingPlant] = useState<Plant | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    area: '',
    city: '',
    capacity: '',
    description: '',
  });

  const filteredPlants = useMemo(() => {
    let result = plants;

    if (statusFilter !== 'all') {
      result = result.filter(p => p.status === statusFilter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.location.area.toLowerCase().includes(query) ||
        p.location.city.toLowerCase().includes(query)
      );
    }

    return result;
  }, [plants, searchQuery, statusFilter]);

  const stats = useMemo(() => ({
    total: plants.length,
    operational: plants.filter(p => p.status === 'operational').length,
    maintenance: plants.filter(p => p.status === 'maintenance').length,
    offline: plants.filter(p => p.status === 'offline').length,
  }), [plants]);

  const handleAddPlant = () => {
    createPlant({
      name: formData.name,
      location: {
        address: formData.address,
        area: formData.area,
        city: formData.city,
        country: 'Pakistan',
      },
      numberOfTaps: 2,
      pricing: [
        { waterType: 'normal', pricePerLiter: 2, pricePerGallon: 30, pricePerBottle: 5 },
        { waterType: 'mineral', pricePerLiter: 5, pricePerGallon: 80, pricePerBottle: 15 },
      ],
      operatingHours: { open: '08:00', close: '20:00' },
      description: formData.description,
    }, 'admin'); // 'admin' as managerId for now
    setShowAddDialog(false);
    resetForm();
  };

  const handleToggleStatus = (plant: Plant) => {
    const newStatus: PlantStatus = plant.status === 'operational' ? 'offline' : 'operational';
    updatePlantStatus(plant.id, newStatus);
  };

  const handleDeletePlant = () => {
    // Not implemented: deletePlant
    setDeletingPlant(null);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      address: '',
      area: '',
      city: '',
      capacity: '',
      description: '',
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <FadeIn>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Plants Management</h1>
            <p className="text-muted-foreground">
              Manage your water filtration plants
            </p>
          </div>
          <Button variant="gradient" onClick={() => setShowAddDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Plant
          </Button>
        </div>
      </FadeIn>

      {/* Stats */}
      <FadeIn delay={0.1}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">Total Plants</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </CardContent>
          </Card>
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4">
              <p className="text-sm text-green-600">Operational</p>
              <p className="text-2xl font-bold text-green-700">{stats.operational}</p>
            </CardContent>
          </Card>
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-4">
              <p className="text-sm text-yellow-600">Maintenance</p>
              <p className="text-2xl font-bold text-yellow-700">{stats.maintenance}</p>
            </CardContent>
          </Card>
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-4">
              <p className="text-sm text-red-600">Offline</p>
              <p className="text-2xl font-bold text-red-700">{stats.offline}</p>
            </CardContent>
          </Card>
        </div>
      </FadeIn>

      {/* Filters */}
      <FadeIn delay={0.2}>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search plants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="operational">Operational</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              <SelectItem value="offline">Offline</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </FadeIn>

      {/* Plants Table/Grid */}
      {filteredPlants.length === 0 ? (
        <EmptyState
          icon={<Droplets className="h-12 w-12" />}
          title="No plants found"
          description={searchQuery ? "Try adjusting your search" : "Add your first plant to get started"}
          action={{
            label: 'Add Plant',
            onClick: () => setShowAddDialog(true),
          }}
        />
      ) : (
        <FadeIn delay={0.3}>
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left p-4 font-medium">Plant</th>
                    <th className="text-left p-4 font-medium">Location</th>
                    <th className="text-left p-4 font-medium">Status</th>
                    <th className="text-left p-4 font-medium">Taps</th>
                    <th className="text-left p-4 font-medium">Capacity</th>
                    <th className="text-left p-4 font-medium">Created</th>
                    <th className="text-right p-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPlants.map((plant) => (
                    <tr key={plant.id} className="border-b hover:bg-muted/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-sky-100">
                            <Droplets className="h-5 w-5 text-sky-600" />
                          </div>
                          <div>
                            <p className="font-medium">{plant.name}</p>
                            <p className="text-xs text-muted-foreground">{plant.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{plant.location.area}, {plant.location.city}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <StatusBadge status={plant.status} />
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{plant.taps.length} taps</span>
                      </td>
                      {/* <td className="p-4">
                        <span className="text-sm">{plant.capacity}L</span>
                      </td> */}
                      <td className="p-4">
                        <span className="text-sm text-muted-foreground">
                          {formatDate(plant.createdAt)}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleStatus(plant)}
                            title={plant.status === 'operational' ? 'Turn Off' : 'Turn On'}
                          >
                            {plant.status === 'operational' ? (
                              <PowerOff className="h-4 w-4" />
                            ) : (
                              <Power className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditingPlant(plant)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setDeletingPlant(plant)}
                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </FadeIn>
      )}

      {/* Add Plant Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Plant</DialogTitle>
            <DialogDescription>
              Create a new water filtration plant
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="name">Plant Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Central Station Plant"
              />
            </div>
            <div>
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Full street address"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="area">Area</Label>
                <Input
                  id="area"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  placeholder="e.g., Gulberg"
                />
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g., Lahore"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="capacity">Capacity (Liters)</Label>
              <Input
                id="capacity"
                type="number"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                placeholder="e.g., 5000"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowAddDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button variant="gradient" onClick={handleAddPlant} disabled={!formData.name || !formData.area}>
              Add Plant
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deletingPlant} onOpenChange={() => setDeletingPlant(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Plant</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{deletingPlant?.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingPlant(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeletePlant}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
