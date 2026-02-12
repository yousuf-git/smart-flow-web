'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, Droplets, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plant } from '@/types';
import { formatCurrency, getStatusColor, getWaterTypeColor } from '@/lib/utils';
import { APP_CONFIG } from '@/config';
import { StatusBadge } from '@/components/shared/status-badge';

interface PlantCardProps {
  plant: Plant;
  onClick?: () => void;
  compact?: boolean;
}

export function PlantCard({ plant, onClick, compact = false }: PlantCardProps) {
  const availableTaps = plant.taps.filter((tap) => tap.status === 'available').length;
  const lowestPrice = Math.min(...plant.pricing.map((p) => p.pricePerLiter));

  if (compact) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className="cursor-pointer"
      >
        <Card className="overflow-hidden hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-sky-100 to-cyan-100">
                <Droplets className="h-6 w-6 text-sky-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{plant.name}</h3>
                <p className="text-sm text-muted-foreground truncate">
                  {plant.location.area}, {plant.location.city}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <Card className="overflow-hidden hover:shadow-lg transition-all">
        {/* Image/Header */}
        <div className="relative h-32 bg-gradient-to-br from-sky-400 to-cyan-500">
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute bottom-3 left-3">
            <StatusBadge status={plant.status} size="sm" />
          </div>
          <div className="absolute bottom-3 right-3">
            <span className="px-2 py-1 rounded-lg bg-white/90 text-sm font-semibold text-sky-600">
              From {formatCurrency(lowestPrice, APP_CONFIG.currency.symbol)}/L
            </span>
          </div>
        </div>

        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-1">{plant.name}</h3>
          
          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{plant.location.area}, {plant.location.city}</span>
          </div>

          <div className="flex items-center gap-4 text-sm mb-3">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{plant.operatingHours.open} - {plant.operatingHours.close}</span>
            </div>
            <div className="flex items-center gap-1">
              <Droplets className="h-4 w-4 text-muted-foreground" />
              <span>{availableTaps}/{plant.taps.length} taps available</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {plant.pricing.map((p) => (
              <span
                key={p.waterType}
                className={`px-2 py-0.5 rounded-full text-xs font-medium ${getWaterTypeColor(
                  p.waterType
                )}`}
              >
                {p.waterType}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface TapCardProps {
  tap: Plant['taps'][0];
  pricing: Plant['pricing'][0];
  selected?: boolean;
  onSelect?: () => void;
}

export function TapCard({ tap, pricing, selected, onSelect }: TapCardProps) {
  const isAvailable = tap.status === 'available';

  return (
    <motion.div
      whileHover={isAvailable ? { scale: 1.02 } : undefined}
      whileTap={isAvailable ? { scale: 0.98 } : undefined}
      onClick={isAvailable ? onSelect : undefined}
      className={`cursor-${isAvailable ? 'pointer' : 'not-allowed'}`}
    >
      <Card
        className={`overflow-hidden transition-all ${
          selected
            ? 'ring-2 ring-sky-500 shadow-lg'
            : isAvailable
            ? 'hover:shadow-md'
            : 'opacity-60'
        }`}
      >
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div
                className={`p-2 rounded-lg ${
                  isAvailable
                    ? 'bg-gradient-to-br from-sky-100 to-cyan-100'
                    : 'bg-gray-100'
                }`}
              >
                <Droplets
                  className={`h-5 w-5 ${isAvailable ? 'text-sky-500' : 'text-gray-400'}`}
                />
              </div>
              <div>
                <h4 className="font-semibold">Tap #{tap.tapNumber}</h4>
                <span className={`text-xs font-medium ${getWaterTypeColor(tap.waterType)} px-1.5 py-0.5 rounded-full`}>
                  {tap.waterType}
                </span>
              </div>
            </div>
            <StatusBadge status={tap.status} size="sm" />
          </div>

          {isAvailable && pricing && (
            <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
              <div className="text-center p-2 rounded-lg bg-muted">
                <p className="text-xs text-muted-foreground">Per Bottle</p>
                <p className="font-semibold">
                  {formatCurrency(pricing.pricePerBottle, APP_CONFIG.currency.symbol)}
                </p>
              </div>
              <div className="text-center p-2 rounded-lg bg-muted">
                <p className="text-xs text-muted-foreground">Per Gallon</p>
                <p className="font-semibold">
                  {formatCurrency(pricing.pricePerGallon, APP_CONFIG.currency.symbol)}
                </p>
              </div>
            </div>
          )}

          {isAvailable && (
            <p className="text-xs text-muted-foreground mt-2 text-center">
              Max: {tap.maxBottlesPerTransaction} bottles or {tap.maxGallonsPerTransaction} gallons
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
