'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { QRScanner } from '@/components/features/qr-scanner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Camera, 
  X, 
  AlertCircle, 
  CheckCircle,
  Droplets 
} from 'lucide-react';
import { FadeIn } from '@/components/shared/animations';
import { getTapByQRCode } from '@/data/plants.data';
import { usePlantStore } from '@/stores/plant.store';

export default function ScanPage() {
  const router = useRouter();
  const { selectPlant } = usePlantStore();
  const [showScanner, setShowScanner] = useState(false);
  const [scanResult, setScanResult] = useState<{
    success: boolean;
    message: string;
    plantId?: string;
    tapId?: string;
  } | null>(null);

  const handleScanSuccess = (decodedText: string) => {
    console.log('QR Code scanned:', decodedText);
    
    const result = getTapByQRCode(decodedText);
    
    if (result) {
      console.log('Valid QR code found:', result);
      setScanResult({
        success: true,
        message: `Found: ${result.plant.name} - Tap #${result.tap.tapNumber}`,
        plantId: result.plant.id,
        tapId: result.tap.id,
      });
      selectPlant(result.plant);
    } else {
      console.warn('Invalid QR code data:', decodedText);
      setScanResult({
        success: false,
        message: 'Invalid QR code. Please scan a SmartFlow tap QR code. Make sure you\'re scanning the correct code.',
      });
    }
    setShowScanner(false);
  };

  const handleProceed = () => {
    if (scanResult?.plantId) {
      router.push(`/user/transaction?plantId=${scanResult.plantId}&tapId=${scanResult.tapId}`);
    }
  };

  const handleScanAgain = () => {
    setScanResult(null);
    setShowScanner(true);
  };

  return (
    <div className="min-h-screen px-4 py-6 safe-area-top">
      <FadeIn>
        <h1 className="text-2xl font-bold mb-2">Scan QR Code</h1>
        <p className="text-muted-foreground mb-6">
          Point your camera at the QR code on the water tap
        </p>
      </FadeIn>

      {/* Scanner result */}
      <AnimatePresence mode="wait">
        {scanResult ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className={`mb-6 ${scanResult.success ? 'border-green-200' : 'border-red-200'}`}>
              <CardContent className="p-6 text-center">
                <div
                  className={`inline-flex p-4 rounded-full mb-4 ${
                    scanResult.success ? 'bg-green-100' : 'bg-red-100'
                  }`}
                >
                  {scanResult.success ? (
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  ) : (
                    <AlertCircle className="h-8 w-8 text-red-600" />
                  )}
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  {scanResult.success ? 'QR Code Scanned!' : 'Invalid QR Code'}
                </h3>
                <p className="text-muted-foreground mb-6">{scanResult.message}</p>
                
                {scanResult.success ? (
                  <div className="space-y-3">
                    <Button onClick={handleProceed} variant="gradient" className="w-full">
                      Proceed to Purchase
                    </Button>
                    <Button onClick={handleScanAgain} variant="outline" className="w-full">
                      Scan Different Code
                    </Button>
                  </div>
                ) : (
                  <Button onClick={handleScanAgain} className="w-full">
                    Try Again
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ) : !showScanner ? (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            {/* Illustration */}
            <div className="flex justify-center mb-8">
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-sky-400 to-cyan-500 rounded-3xl blur-2xl opacity-30" />
                <div className="relative bg-gradient-to-br from-sky-500 to-cyan-500 rounded-3xl p-8">
                  <Camera className="h-24 w-24 text-white" />
                </div>
              </motion.div>
            </div>

            {/* Instructions */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">How it works</h3>
                <div className="space-y-4">
                  {[
                    { step: 1, text: 'Tap "Start Scanning" below' },
                    { step: 2, text: 'Point camera at the QR code on the tap' },
                    { step: 3, text: 'Select water quantity and confirm' },
                    { step: 4, text: 'Collect your fresh water!' },
                  ].map((item) => (
                    <div key={item.step} className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-sky-100 text-sky-600 font-semibold text-sm">
                        {item.step}
                      </div>
                      <span className="text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Start button */}
            <Button
              onClick={() => setShowScanner(true)}
              variant="gradient"
              size="xl"
              className="w-full"
            >
              <Camera className="h-5 w-5 mr-2" />
              Start Scanning
            </Button>

            {/* Demo hint */}
            <p className="text-xs text-center text-muted-foreground mt-4">
              💡 Demo: For testing, the scanner will recognize any valid JSON with format:{' '}
              <code className="bg-muted px-1 rounded">
                {`{"plantId": "...", "tapId": "...", "type": "smartflow-tap"}`}
              </code>
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* QR Scanner */}
      <AnimatePresence>
        {showScanner && (
          <QRScanner
            onScanSuccess={handleScanSuccess}
            onClose={() => setShowScanner(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
