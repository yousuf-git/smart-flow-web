'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Droplets, 
  Play,
  Square,
  AlertCircle,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import { Transaction, TransactionItem } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { APP_CONFIG } from '@/config';
import { useTransactionStore } from '@/stores/transaction.store';

interface TransactionProgressProps {
  transaction: Transaction;
  onComplete: () => void;
  onCancel: () => void;
}

export function TransactionProgress({
  transaction,
  onComplete,
  onCancel,
}: TransactionProgressProps) {
  const { updateItemProgress, completeTransaction, cancelTransaction } = useTransactionStore();
  const [dispensingStates, setDispensingStates] = useState<Record<string, 'idle' | 'dispensing' | 'completed' | 'cancelled'>>(
    Object.fromEntries(transaction.items.map(item => [item.id, 'idle']))
  );
  const [itemProgress, setItemProgress] = useState<Record<string, number>>(
    Object.fromEntries(transaction.items.map(item => [item.id, 0]))
  );
  const [activeItem, setActiveItem] = useState<string | null>(null);

  // Simulate water filling for specific cane
  useEffect(() => {
    if (!activeItem) return;

    const state = dispensingStates[activeItem];
    if (state !== 'dispensing') return;

    const item = transaction.items.find(i => i.id === activeItem);
    if (!item) return;

    const duration = item.quantity * 500; // 500ms per litre
    const interval = 50;
    const increment = 100 / (duration / interval);

    const timer = setInterval(() => {
      setItemProgress(prev => {
        const current = prev[activeItem] || 0;
        const next = current + increment;
        if (next >= 100) {
          clearInterval(timer);
          updateItemProgress(activeItem, 'completed');
          setDispensingStates(prev => ({ ...prev, [activeItem]: 'completed' }));
          setItemProgress(prev => ({ ...prev, [activeItem]: 100 }));
          setActiveItem(null);
          return prev;
        }
        return { ...prev, [activeItem]: next };
      });
    }, interval);

    return () => clearInterval(timer);
  }, [activeItem, dispensingStates, transaction.items, updateItemProgress]);

  const handleStartDispensing = (itemId: string) => {
    if (dispensingStates[itemId] !== 'idle') return;
    
    setActiveItem(itemId);
    setDispensingStates(prev => ({ ...prev, [itemId]: 'dispensing' }));
    updateItemProgress(itemId, 'filling');
  };

  const handleAbortDispensing = (itemId: string) => {
    setDispensingStates(prev => ({ ...prev, [itemId]: 'cancelled' }));
    setItemProgress(prev => ({ ...prev, [itemId]: 0 }));
    setActiveItem(null);
  };

  const handleCompleteAll = () => {
    completeTransaction();
    onComplete();
  };

  const allCompleted = transaction.items.every(item => 
    dispensingStates[item.id] === 'completed' || dispensingStates[item.id] === 'cancelled'
  );

  const allCancelled = transaction.items.every(item => 
    dispensingStates[item.id] === 'cancelled'
  );

  const overallProgress = transaction.items.reduce((acc, item) => {
    const progress = itemProgress[item.id] || 0;
    return acc + (progress / transaction.items.length);
  }, 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    >
      <Card className="w-full max-w-md max-h-[90vh] overflow-auto">
        <div className="sticky top-0 bg-background border-b p-4">
          <div className="text-center mb-4">
            <motion.div
              animate={{
                scale: activeItem ? [1, 1.1, 1] : 1,
              }}
              transition={{
                duration: 1,
                repeat: activeItem ? Infinity : 0,
              }}
              className="inline-block p-3 rounded-full bg-gradient-to-br from-sky-100 to-cyan-100 mb-3"
            >
              <Droplets className="h-8 w-8 text-sky-500" />
            </motion.div>
            <h2 className="text-lg font-bold">
              {allCompleted ? 'Dispensing Complete' : activeItem ? 'Dispensing Water' : 'Ready to Dispense'}
            </h2>
            <p className="text-sm text-muted-foreground">
              {transaction.plantName}
            </p>
          </div>

          {/* Overall Progress */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span>Overall Progress</span>
              <span>{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} className="h-2" />
          </div>
        </div>

        {/* Canes List */}
        <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
          {transaction.items.map((item, index) => {
            const state = dispensingStates[item.id] || 'idle';
            const progress = itemProgress[item.id] || 0;
            const isActive = activeItem === item.id;

            return (
              <motion.div
                key={item.id}
                layout
                className={`rounded-xl border-2 p-4 transition-colors ${
                  isActive ? 'border-sky-400 bg-sky-50' : 
                  state === 'completed' ? 'border-green-200 bg-green-50' :
                  state === 'cancelled' ? 'border-red-200 bg-red-50' :
                  'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`flex-shrink-0 p-2 rounded-full ${
                    state === 'completed' ? 'bg-green-100' :
                    state === 'cancelled' ? 'bg-red-100' :
                    isActive ? 'bg-sky-100' :
                    'bg-gray-100'
                  }`}>
                    {state === 'completed' ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : state === 'cancelled' ? (
                      <XCircle className="h-5 w-5 text-red-500" />
                    ) : isActive ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Zap className="h-5 w-5 text-sky-500" />
                      </motion.div>
                    ) : (
                      <Droplets className="h-5 w-5 text-gray-400" />
                    )}
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-sm">
                      Cane {index + 1}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.quantity} Litres • {item.waterType}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-bold text-sky-600">
                      {formatCurrency(item.subtotal, APP_CONFIG.currency.symbol)}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                {state === 'dispensing' && (
                  <div className="mb-3">
                    <Progress value={progress} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1 text-center">
                      {Math.round(progress)}%
                    </p>
                  </div>
                )}

                {/* Controls */}
                <div className="flex gap-2">
                  {state === 'idle' && (
                    <Button
                      size="sm"
                      variant="default"
                      className="flex-1"
                      onClick={() => handleStartDispensing(item.id)}
                    >
                      <Play className="h-4 w-4 mr-1" />
                      Start
                    </Button>
                  )}
                  {state === 'dispensing' && (
                    <Button
                      size="sm"
                      variant="destructive"
                      className="flex-1"
                      onClick={() => handleAbortDispensing(item.id)}
                    >
                      <Square className="h-4 w-4 mr-1" />
                      Abort
                    </Button>
                  )}
                  {(state === 'completed' || state === 'cancelled') && (
                    <div className="flex-1 flex items-center justify-center">
                      <span className="text-xs font-semibold text-muted-foreground">
                        {state === 'completed' ? '✓ Done' : '✕ Cancelled'}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 border-t bg-background p-4 space-y-3">
          {/* Total Summary */}
          <div className="bg-sky-50 rounded-lg p-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold">Total Amount</span>
              <span className="text-xl font-bold text-sky-600">
                {formatCurrency(transaction.totalAmount, APP_CONFIG.currency.symbol)}
              </span>
            </div>
          </div>

          {/* Info Alert */}
          {!allCompleted && (
            <div className="flex items-center gap-2 p-2 rounded bg-blue-50 text-blue-600 text-xs">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>Dispense each cane individually by clicking Start</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            {!allCompleted ? (
              <>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={onCancel}
                >
                  Cancel All
                </Button>
                {allCancelled && (
                  <Button
                    variant="default"
                    className="flex-1"
                    onClick={onCancel}
                  >
                    Close
                  </Button>
                )}
              </>
            ) : (
              <Button
                variant="gradient"
                className="w-full"
                onClick={handleCompleteAll}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Complete Transaction
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
