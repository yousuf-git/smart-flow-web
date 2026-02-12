'use client';

import { motion } from 'framer-motion';
import { Wallet } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { APP_CONFIG } from '@/config';

interface WalletCardProps {
  balance: number;
  compact?: boolean;
  className?: string;
}

export function WalletCard({ balance, compact = false, className = '' }: WalletCardProps) {
  if (compact) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div className="p-1.5 rounded-lg bg-gradient-to-br from-sky-400 to-cyan-500">
          <Wallet className="h-4 w-4 text-white" />
        </div>
        <span className="font-semibold text-sm">
          {formatCurrency(balance, APP_CONFIG.currency.symbol)}
        </span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-500 to-teal-500 p-6 text-white shadow-lg ${className}`}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
      
      {/* Content */}
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-xl bg-white/20 backdrop-blur-sm">
            <Wallet className="h-5 w-5" />
          </div>
          <span className="text-sm font-medium opacity-90">Wallet Balance</span>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-3xl font-bold">
            {formatCurrency(balance, APP_CONFIG.currency.symbol)}
          </span>
        </motion.div>
        
        <p className="text-sm opacity-75 mt-2">Available for purchases</p>
      </div>
    </motion.div>
  );
}
