import { WaterType } from './plant.types';

// Transaction status
export type TransactionStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'failed';

// Transaction item (for multiple bottles/gallons)
export interface TransactionItem {
  id: string;
  tapId: string;
  tapNumber: number;
  waterType: WaterType;
  quantity: number; // number of bottles or gallons
  unit: 'bottle' | 'gallon';
  volumeInLiters: number;
  pricePerUnit: number;
  subtotal: number;
  status: 'pending' | 'filling' | 'completed' | 'cancelled';
  startedAt?: string;
  completedAt?: string;
}

// Transaction
export interface Transaction {
  id: string;
  userId: string;
  plantId: string;
  plantName: string;
  items: TransactionItem[];
  totalAmount: number;
  totalVolume: number; // liters
  status: TransactionStatus;
  // Progress tracking
  currentItemIndex: number;
  progress: number; // 0-100
  // Timestamps
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  // Payment
  paymentMethod: 'wallet';
  walletBalanceBefore: number;
  walletBalanceAfter?: number;
}

// Transaction creation request
export interface CreateTransactionRequest {
  plantId: string;
  items: {
    tapId: string;
    quantity: number;
    unit: 'bottle' | 'gallon';
  }[];
}

// Wallet transaction for history
export interface WalletTransaction {
  id: string;
  userId: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  relatedTransactionId?: string;
  balanceBefore: number;
  balanceAfter: number;
  createdAt: string;
}
