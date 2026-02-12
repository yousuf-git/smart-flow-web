'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui';
import { getStatusColor, capitalizeFirst } from '@/lib/utils';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
  animated?: boolean;
}

export function StatusBadge({ status, size = 'md', animated = false }: StatusBadgeProps) {
  const colorClass = getStatusColor(status);
  const displayStatus = capitalizeFirst(status.replace('_', ' '));

  const badge = (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${colorClass} ${
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      }`}
    >
      {(status === 'active' || status === 'available' || status === 'in_progress') && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
            status === 'in_progress' ? 'bg-blue-400' : 'bg-green-400'
          }`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${
            status === 'in_progress' ? 'bg-blue-500' : 'bg-green-500'
          }`}></span>
        </span>
      )}
      {displayStatus}
    </span>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {badge}
      </motion.div>
    );
  }

  return badge;
}
