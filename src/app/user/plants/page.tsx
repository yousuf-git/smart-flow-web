'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Filter, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlantCard } from '@/components/features/plant-card';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';
import { EmptyState } from '@/components/shared/empty-state';
import { usePlantStore } from '@/stores/plant.store';
import { Plant } from '@/types';

export default function UserPlantsPage() {
  const { plants } = usePlantStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'operational' | 'nearby'>('all');

  const filteredPlants = useMemo(() => {
    let result = plants;

    // Status filter
    if (activeFilter === 'operational') {
      result = result.filter(p => p.status === 'operational');
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.location.area.toLowerCase().includes(query) ||
        p.location.city.toLowerCase().includes(query) ||
        p.location.address.toLowerCase().includes(query)
      );
    }

    return result;
  }, [plants, searchQuery, activeFilter]);

  const waterTypes = useMemo(() => {
    const types = new Set<string>();
    plants.forEach(p => p.taps.forEach(t => types.add(t.waterType)));
    return Array.from(types);
  }, [plants]);

  return (
    <div className="min-h-screen pb-24 safe-area-top">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl">
        <div className="px-4 pt-4 pb-3">
          <FadeIn>
            <h1 className="text-2xl font-bold mb-1">Find Plants</h1>
            <p className="text-muted-foreground text-sm">
              Discover water plants near you
            </p>
          </FadeIn>
        </div>

        {/* Search */}
        <div className="px-4 pb-3">
          <FadeIn delay={0.1}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search by name, area, or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 rounded-xl bg-muted/50"
              />
            </div>
          </FadeIn>
        </div>

        {/* Filters */}
        <div className="px-4 pb-3 flex gap-2 overflow-x-auto scrollbar-none">
          <FadeIn delay={0.2}>
            <div className="flex gap-2">
              <Button
                variant={activeFilter === 'all' ? 'default' : 'outline'}
                size="sm"
                className="rounded-full"
                onClick={() => setActiveFilter('all')}
              >
                All Plants
                <Badge variant="secondary" className="ml-2">
                  {plants.length}
                </Badge>
              </Button>
              <Button
                variant={activeFilter === 'operational' ? 'default' : 'outline'}
                size="sm"
                className="rounded-full"
                onClick={() => setActiveFilter('operational')}
              >
                <span className="w-2 h-2 rounded-full bg-green-500 mr-2" />
                Operational
              </Button>
              <Button
                variant={activeFilter === 'nearby' ? 'default' : 'outline'}
                size="sm"
                className="rounded-full"
                onClick={() => setActiveFilter('nearby')}
              >
                <MapPin className="h-4 w-4 mr-2" />
                Nearby
              </Button>
            </div>
          </FadeIn>
        </div>

        <div className="h-px bg-border" />
      </div>

      {/* Plants List */}
      <div className="px-4 py-4">
        {filteredPlants.length === 0 ? (
          <EmptyState
            icon={<Search className="h-12 w-12" />}
            title="No plants found"
            description={searchQuery 
              ? "Try adjusting your search terms"
              : "No plants match your current filters"
            }
            action={{
              label: 'Clear Filters',
              onClick: () => { setSearchQuery(''); setActiveFilter('all'); },
            }}
          />
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              {filteredPlants.length} plant{filteredPlants.length !== 1 ? 's' : ''} found
            </p>
            
            <StaggerContainer staggerDelay={0.05} className="space-y-4">
              {filteredPlants.map((plant) => (
                <StaggerItem key={plant.id}>
                  <PlantCard plant={plant} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </>
        )}
      </div>
    </div>
  );
}
