'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  Droplets, 
  AlertCircle,
  CheckCircle,
  Trash2,
  Home
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { TransactionProgress } from '@/components/features/transaction-progress';
import { FadeIn } from '@/components/shared/animations';
import { WalletCard } from '@/components/shared/wallet-card';
import { usePlantStore } from '@/stores/plant.store';
import { useTransactionStore } from '@/stores/transaction.store';
import { useAuthStore } from '@/stores/auth.store';
import { formatCurrency } from '@/lib/utils';
import { APP_CONFIG } from '@/config';
import { Plant, Tap, Transaction } from '@/types';
import Link from 'next/link';
import { LoadingSpinner } from '@/components/shared/loading';

interface CanerOrder {
  id: string;
  capacity: number; // in litres
}

function TransactionPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const plantId = searchParams.get('plantId');
  const tapId = searchParams.get('tapId');
  
  const { getPlantById } = usePlantStore();
  const { createTransaction, currentTransaction, startTransaction } = useTransactionStore();
  const { user } = useAuthStore();
  
  const [plant, setPlant] = useState<Plant | null>(null);
  const [selectedTap, setSelectedTap] = useState<Tap | null>(null);
  const [canes, setCanes] = useState<CanerOrder[]>([]);
  const [showProgress, setShowProgress] = useState(false);
  const [completedTransaction, setCompletedTransaction] = useState<Transaction | null>(null);
  
  useEffect(() => {
    if (plantId) {
      const foundPlant = getPlantById(plantId);
      if (foundPlant) {
        setPlant(foundPlant);
        if (tapId) {
          const tap = foundPlant.taps.find(t => t.id === tapId);
          if (tap && tap.status === 'available') {
            setSelectedTap(tap);
          }
        }
      }
    }
  }, [plantId, tapId, getPlantById]);

  const addCane = () => {
    setCanes([...canes, { id: Date.now().toString(), capacity: 19 }]);
  };

  const removeCane = (id: string) => {
    setCanes(canes.filter(c => c.id !== id));
  };

  const updateCaneCapacity = (id: string, capacity: number) => {
    setCanes(canes.map(c => c.id === id ? { ...c, capacity: Math.max(1, capacity) } : c));
  };

  const totalLitres = canes.reduce((sum, cane) => sum + cane.capacity, 0);
  const pricing = selectedTap 
    ? plant?.pricing.find(p => p.waterType === selectedTap.waterType)
    : null;
  
  const pricePerLitre = pricing 
    ? pricing.pricePerGallon / 19 // Assuming 19L per gallon
    : 0;
  
  const totalAmount = pricePerLitre * totalLitres;
  const insufficientBalance = (user?.wallet || 0) < totalAmount;

  const handleStartTransaction = () => {
    // Ensure required data exists before proceeding
    if (!selectedTap || !plant) return;

    // TODO: Add validation back after testing
    // if (canes.length === 0 || insufficientBalance) return;

    console.log('Starting transaction with:', { plant: plant.id, canes });

    const transaction = createTransaction({
      plantId: plant.id,
      items: canes.map((cane, index) => ({
        tapId: selectedTap.id,
        quantity: cane.capacity,
        unit: 'litre' as any,
        tapNumber: index + 1,
      })),
    });

    console.log('Created transaction:', transaction);

    if (transaction) {
      startTransaction();
      setShowProgress(true);
    }
  };

  const handleTransactionComplete = () => {
    setCompletedTransaction(currentTransaction);
    setShowProgress(false);
  };

  const handleTransactionCancel = () => {
    setShowProgress(false);
  };

  // Success view
  if (completedTransaction) {
    return (
      <div className="min-h-screen px-4 py-6 safe-area-top flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mb-6"
        >
          <div className="p-6 rounded-full bg-green-100">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center max-w-sm"
        >
          <h1 className="text-2xl font-bold mb-2">Transaction Complete!</h1>
          <p className="text-muted-foreground mb-6">
            Your water has been dispensed successfully
          </p>
          
          <Card className="mb-6 text-left">
            <CardContent className="p-4">
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Plant</span>
                <span className="font-medium">{completedTransaction.plantName}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-bold text-sky-600">
                  {formatCurrency(completedTransaction.totalAmount, APP_CONFIG.currency.symbol)}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Volume</span>
                <span className="font-medium">{completedTransaction.totalVolume} L</span>
              </div>
            </CardContent>
          </Card>
          
          <div className="space-y-3">
            <Link href="/user">
              <Button variant="gradient" className="w-full">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <Link href="/user/history">
              <Button variant="outline" className="w-full">
                View History
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!plant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner text="Loading plant..." />
      </div>
    );
  }

  if (!selectedTap) {
    return (
      <div className="min-h-screen px-4 py-6 safe-area-top">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-lg font-bold mb-2">Tap Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The selected tap is not available or not in service
          </p>
          <Link href="/user/scan">
            <Button>Scan Another Tap</Button>
          </Link>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className="min-h-screen pb-24 safe-area-top">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl border-b">
          <div className="flex items-center gap-3 px-4 py-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="font-semibold text-sm">{plant.name}</h1>
              <p className="text-xs text-muted-foreground">
                {plant.location.area}
              </p>
            </div>
          </div>
        </div>

        <div className="px-4 py-4 space-y-6">
          {/* Wallet Preview */}
          <FadeIn>
            <WalletCard balance={user?.wallet || 0} compact className="mb-2" />
          </FadeIn>

          {/* Selected Tap Summary */}
          <FadeIn delay={0.1}>
            <Card className="border-sky-200 bg-sky-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-full bg-sky-200">
                    <Droplets className="h-5 w-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Tap #{selectedTap.tapNumber}</p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {selectedTap.waterType} Water
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Status: <span className="font-semibold text-sky-600">Available</span>
                </p>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Canes Selection */}
          <FadeIn delay={0.2}>
            <div>
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-semibold">Canes</h2>
                <span className="text-sm text-muted-foreground">Total: {totalLitres}L</span>
              </div>
              
              <div className="space-y-2">
                <AnimatePresence>
                  {canes.map((cane, index) => (
                    <motion.div
                      key={cane.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <Card>
                        <CardContent className="p-3">
                          <div className="flex items-center gap-3">
                            <div className="flex-1">
                              <Label className="text-xs text-muted-foreground mb-1 block">
                                Cane {index + 1}
                              </Label>
                              <div className="flex items-center gap-2">
                                <Input
                                  type="number"
                                  min="1"
                                  max="99"
                                  value={cane.capacity}
                                  onChange={(e) => updateCaneCapacity(cane.id, parseInt(e.target.value) || 1)}
                                  className="w-20 h-9 text-center"
                                />
                                <span className="text-sm text-muted-foreground">Litres</span>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeCane(cane.id)}
                              className="h-9 w-9 text-red-500 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <Button
                variant="outline"
                className="w-full mt-3"
                onClick={addCane}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Cane
              </Button>
            </div>
          </FadeIn>

          {/* Pricing Summary */}
          {canes.length > 0 && (
            <FadeIn delay={0.3}>
              <Card className="border-sky-100 bg-sky-50/50">
                <CardContent className="p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price per Litre</span>
                    <span className="font-medium">{formatCurrency(pricePerLitre, APP_CONFIG.currency.symbol)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Litres</span>
                    <span className="font-medium">{totalLitres} L</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between items-center">
                    <span className="font-semibold">Total Amount</span>
                    <span className="text-xl font-bold text-sky-600">
                      {formatCurrency(totalAmount, APP_CONFIG.currency.symbol)}
                    </span>
                  </div>
                  {insufficientBalance && (
                    <div className="flex items-center gap-2 p-2 rounded bg-red-50 text-red-600 text-xs">
                      <AlertCircle className="h-4 w-4 flex-shrink-0" />
                      <span>Insufficient balance. Please recharge wallet.</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </FadeIn>
          )}

          {/* Bottom Action Bar */}
          <div className="mt-6 pb-4">
            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              disabled={canes.length === 0 || insufficientBalance}
              onClick={handleStartTransaction}
            >
              <Droplets className="h-5 w-5 mr-2" />
              {canes.length === 0 
                ? 'Add canes to proceed' 
                : insufficientBalance 
                ? 'Insufficient balance' 
                : 'Confirm Payment & Start Dispensing'}
            </Button>
          </div>
        </div>
      </div>

      {/* Transaction Progress Modal */}
      <AnimatePresence>
        {showProgress && currentTransaction && (
          <TransactionProgress
            transaction={currentTransaction}
            onComplete={handleTransactionComplete}
            onCancel={handleTransactionCancel}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default function TransactionPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner text="Loading..." />
      </div>
    }>
      <TransactionPageContent />
    </Suspense>
  );
}
