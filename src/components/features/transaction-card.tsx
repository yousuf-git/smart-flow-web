'use client';

import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Droplets, 
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Transaction, WalletTransaction } from '@/types';
import { formatCurrency, formatDateTime, formatRelativeTime } from '@/lib/utils';
import { APP_CONFIG } from '@/config';
import { StatusBadge } from '@/components/shared/status-badge';

interface TransactionCardProps {
  transaction: Transaction;
  onClick?: () => void;
}

export function TransactionCard({ transaction, onClick }: TransactionCardProps) {
  const statusIcon = {
    completed: <CheckCircle className="h-5 w-5 text-green-500" />,
    in_progress: <Clock className="h-5 w-5 text-blue-500" />,
    pending: <AlertCircle className="h-5 w-5 text-yellow-500" />,
    cancelled: <XCircle className="h-5 w-5 text-red-500" />,
    failed: <XCircle className="h-5 w-5 text-red-500" />,
  };

  return (
    <motion.div
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <Card className="overflow-hidden hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-sky-100 to-cyan-100">
              <Droplets className="h-6 w-6 text-sky-500" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold">{transaction.plantName}</h3>
                  <p className="text-sm text-muted-foreground">
                    {transaction.items.length} item
                    {transaction.items.length > 1 ? 's' : ''} • {transaction.totalVolume}L
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">
                    {formatCurrency(transaction.totalAmount, APP_CONFIG.currency.symbol)}
                  </p>
                  <StatusBadge status={transaction.status} size="sm" />
                </div>
              </div>

              <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{formatRelativeTime(transaction.createdAt)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface WalletTransactionCardProps {
  transaction: WalletTransaction;
}

export function WalletTransactionCard({ transaction }: WalletTransactionCardProps) {
  const isCredit = transaction.type === 'credit';

  return (
    <motion.div
      whileHover={{ x: 4 }}
      className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors"
    >
      <div
        className={`p-2 rounded-full ${
          isCredit ? 'bg-green-100' : 'bg-red-100'
        }`}
      >
        {isCredit ? (
          <ArrowDownLeft className="h-5 w-5 text-green-600" />
        ) : (
          <ArrowUpRight className="h-5 w-5 text-red-600" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium">{transaction.description}</p>
        <p className="text-sm text-muted-foreground">
          {formatDateTime(transaction.createdAt)}
        </p>
      </div>

      <div className="text-right">
        <p
          className={`font-semibold ${
            isCredit ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {isCredit ? '+' : '-'}
          {formatCurrency(transaction.amount, APP_CONFIG.currency.symbol)}
        </p>
        <p className="text-xs text-muted-foreground">
          Bal: {formatCurrency(transaction.balanceAfter, APP_CONFIG.currency.symbol)}
        </p>
      </div>
    </motion.div>
  );
}

interface TransactionDetailProps {
  transaction: Transaction;
}

export function TransactionDetail({ transaction }: TransactionDetailProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="inline-block p-4 rounded-full bg-gradient-to-br from-sky-100 to-cyan-100 mb-4">
          <Droplets className="h-8 w-8 text-sky-500" />
        </div>
        <h2 className="text-xl font-bold">{transaction.plantName}</h2>
        <StatusBadge status={transaction.status} animated />
      </div>

      {/* Amount */}
      <div className="text-center py-4">
        <p className="text-4xl font-bold">
          {formatCurrency(transaction.totalAmount, APP_CONFIG.currency.symbol)}
        </p>
        <p className="text-muted-foreground">
          {transaction.totalVolume} Liters Total
        </p>
      </div>

      {/* Items */}
      <div className="space-y-3">
        <h3 className="font-semibold">Items</h3>
        {transaction.items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-3 rounded-xl bg-muted"
          >
            <div>
              <p className="font-medium">
                Tap #{item.tapNumber} - {item.waterType}
              </p>
              <p className="text-sm text-muted-foreground">
                {item.quantity} {item.unit}
                {item.quantity > 1 ? 's' : ''} ({item.volumeInLiters}L)
              </p>
            </div>
            <p className="font-semibold">
              {formatCurrency(item.subtotal, APP_CONFIG.currency.symbol)}
            </p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="space-y-3">
        <h3 className="font-semibold">Timeline</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span>Created: {formatDateTime(transaction.createdAt)}</span>
          </div>
          {transaction.startedAt && (
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Started: {formatDateTime(transaction.startedAt)}</span>
            </div>
          )}
          {transaction.completedAt && (
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>Completed: {formatDateTime(transaction.completedAt)}</span>
            </div>
          )}
          {transaction.cancelledAt && (
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span>Cancelled: {formatDateTime(transaction.cancelledAt)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
