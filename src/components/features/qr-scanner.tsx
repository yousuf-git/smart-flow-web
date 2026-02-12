'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, CameraOff, FlipHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onScanError?: (errorMessage: string) => void;
  onClose?: () => void;
}

export function QRScanner({ onScanSuccess, onScanError, onClose }: QRScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [hasCamera, setHasCamera] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInitializingRef = useRef(false);
  const isRunningRef = useRef(false);
  const isCleaningUpRef = useRef(false);
  const hasScannedRef = useRef(false);

  // Cleanup scanner safely
  const cleanupScanner = useCallback(async () => {
    if (isCleaningUpRef.current) return;
    isCleaningUpRef.current = true;

    try {
      if (scannerRef.current) {
        // Check if scanner is actually running before stopping
        try {
          await scannerRef.current.stop();
        } catch (err: any) {
          // Only log if it's not the expected "not running" error
          if (err?.message && !err.message.includes('not running')) {
            console.warn('Cleanup warning:', err?.message);
          }
        }
        scannerRef.current = null;
      }
    } finally {
      isRunningRef.current = false;
      isInitializingRef.current = false;
      isCleaningUpRef.current = false;
      setIsScanning(false);
    }
  }, []);

  const startScanner = useCallback(async () => {
    // Prevent multiple initialization attempts
    if (isInitializingRef.current || isRunningRef.current) return;
    if (!containerRef.current) return;

    // HTTPS check for mobile camera access
    if (typeof window !== 'undefined' && window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
      setError('Camera access is only allowed on HTTPS or localhost. Please use a secure connection.');
      setHasCamera(false);
      onScanError?.('Insecure context: camera access requires HTTPS.');
      return;
    }

    isInitializingRef.current = true;

    try {
      // Clean up any previous scanner
      await cleanupScanner();

      // Clean up any previous video elements
      const qrReaderDiv = document.getElementById('qr-reader');
      if (qrReaderDiv) {
        qrReaderDiv.innerHTML = '';
      }

      const html5QrCode = new Html5Qrcode('qr-reader');
      scannerRef.current = html5QrCode;

      const config = {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1,
        disableFlip: false,
      };

      hasScannedRef.current = false;

      await html5QrCode.start(
        { facingMode },
        config,
        (decodedText) => {
          if (!hasScannedRef.current) {
            hasScannedRef.current = true;
            if (navigator.vibrate) {
              navigator.vibrate(200);
            }
            
            // Don't try to stop synchronously, just call the callback
            // The scanner will be stopped on component close
            onScanSuccess(decodedText);
          }
        },
        (errorMessage) => {
          // Suppress common scanning errors
          if (!errorMessage.includes('NotFoundException')) {
            console.debug('QR Scan Error:', errorMessage);
          }
        }
      );

      isRunningRef.current = true;
      isInitializingRef.current = false;
      setIsScanning(true);
      setError(null);
    } catch (err: any) {
      console.error('Error starting scanner:', err);
      isRunningRef.current = false;
      isInitializingRef.current = false;
      setIsScanning(false);
      setHasCamera(false);
      
      if (err && err.name === 'NotAllowedError') {
        setError('Camera permission denied. Please allow camera access in your browser settings.');
      } else if (err && err.name === 'NotFoundError') {
        setError('No camera device found.');
      } else if (err?.message?.includes('Camera is not accessible')) {
        setError('Camera is already in use by another app. Please close it and try again.');
      } else {
        setError('Camera access denied or not available. Please ensure camera permissions are granted.');
      }
      onScanError?.('Camera not available');
    }
  }, [facingMode, onScanSuccess, onScanError, cleanupScanner]);

  const toggleCamera = async () => {
    await cleanupScanner();
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  useEffect(() => {
    startScanner();
    
    return () => {
      cleanupScanner();
    };
  }, [facingMode, startScanner, cleanupScanner]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black"
    >
      {/* Close button */}
      {onClose && (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            cleanupScanner();
            onClose();
          }}
          className="absolute top-4 right-4 z-50 text-white hover:bg-white/20"
        >
          <X className="h-6 w-6" />
        </Button>
      )}

      {/* Scanner container */}
      <div className="relative w-full h-full flex items-center justify-center">
        <div
          id="qr-reader"
          ref={containerRef}
          className="w-full max-w-md aspect-square"
        />

        {/* Scanning overlay */}
        {isScanning && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {/* Corners */}
            <div className="relative w-64 h-64">
              {/* Top left */}
              <div className="absolute top-0 left-0 w-12 h-12 border-l-4 border-t-4 border-sky-400 rounded-tl-xl" />
              {/* Top right */}
              <div className="absolute top-0 right-0 w-12 h-12 border-r-4 border-t-4 border-sky-400 rounded-tr-xl" />
              {/* Bottom left */}
              <div className="absolute bottom-0 left-0 w-12 h-12 border-l-4 border-b-4 border-sky-400 rounded-bl-xl" />
              {/* Bottom right */}
              <div className="absolute bottom-0 right-0 w-12 h-12 border-r-4 border-b-4 border-sky-400 rounded-br-xl" />

              {/* Scanning line */}
              <motion.div
                className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent"
                animate={{
                  top: ['10%', '90%', '10%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="absolute bottom-24 left-0 right-0 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-lg font-medium mb-2"
          >
            Point camera at QR code
          </motion.p>
          <p className="text-white/70 text-sm">
            Position the QR code within the frame
          </p>
        </div>

        {/* Controls */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleCamera}
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <FlipHorizontal className="h-5 w-5" />
          </Button>
        </div>

        {/* Error state */}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 p-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <div className="mb-4 p-4 rounded-full bg-red-500/20 inline-block">
                <CameraOff className="h-12 w-12 text-red-400" />
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">Camera Not Available</h3>
              <p className="text-white/70 text-sm mb-6 max-w-xs">{error}</p>
              <Button onClick={startScanner} variant="outline" className="text-white border-white/20">
                <Camera className="h-4 w-4 mr-2" />
                Try Again
              </Button>
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// QR Code display component
export function QRCodeDisplay({
  value,
  size = 200,
  className = '',
}: {
  value: string;
  size?: number;
  className?: string;
}) {
  // Dynamic import for qrcode.react to avoid SSR issues
  const [QRCode, setQRCode] = useState<any>(null);

  useEffect(() => {
    import('qrcode.react').then((mod) => {
      setQRCode(() => mod.QRCodeSVG);
    });
  }, []);

  if (!QRCode) {
    return (
      <div
        className={cn('bg-muted animate-pulse rounded-xl', className)}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div className={cn('p-4 bg-white rounded-2xl shadow-lg', className)}>
      <QRCode
        value={value}
        size={size}
        level="H"
        includeMargin
        bgColor="#ffffff"
        fgColor="#0ea5e9"
      />
    </div>
  );
}
