'use client';

import { motion } from 'framer-motion';
import { Droplets } from 'lucide-react';
import { APP_CONFIG } from '@/config';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

const sizes = {
  sm: { icon: 20, text: 'text-lg' },
  md: { icon: 28, text: 'text-xl' },
  lg: { icon: 36, text: 'text-2xl' },
  xl: { icon: 48, text: 'text-3xl' },
};

export function Logo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const { icon, text } = sizes[size];

  return (
    <motion.div
      className={`flex items-center gap-2 ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-sky-400 to-cyan-500 rounded-xl blur-lg opacity-50"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <div className="relative bg-gradient-to-br from-sky-400 to-cyan-500 rounded-xl p-2">
          <Droplets className="text-white" size={icon} />
        </div>
      </div>
      {showText && (
        <span className={`font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent ${text}`}>
          {APP_CONFIG.name}
        </span>
      )}
    </motion.div>
  );
}
