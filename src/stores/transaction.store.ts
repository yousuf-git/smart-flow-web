import { create } from 'zustand';
import { Transaction, TransactionItem, CreateTransactionRequest } from '@/types';
import { mockTransactions, getPlantById } from '@/data';
import { generateId } from '@/lib/utils';
import { useAuthStore } from './auth.store';

interface TransactionState {
  transactions: Transaction[];
  currentTransaction: Transaction | null;
  isProcessing: boolean;
  
  // Actions
  createTransaction: (request: CreateTransactionRequest) => Transaction | null;
  startTransaction: () => void;
  updateItemProgress: (itemId: string, status: TransactionItem['status']) => void;
  completeTransaction: () => void;
  cancelTransaction: () => void;
  getTransactionsByUser: (userId: string) => Transaction[];
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: mockTransactions,
  currentTransaction: null,
  isProcessing: false,

  createTransaction: (request: CreateTransactionRequest) => {
    const plant = getPlantById(request.plantId);
    const user = useAuthStore.getState().user;
    
    if (!plant || !user) return null;

    const items: TransactionItem[] = request.items.map((item, index) => {
      const tap = plant.taps.find(t => t.id === item.tapId);
      if (!tap) throw new Error('Tap not found');
      
      const pricing = plant.pricing.find(p => p.waterType === tap.waterType);
      if (!pricing) throw new Error('Pricing not found');

      const pricePerUnit = item.unit === 'bottle' ? pricing.pricePerBottle : pricing.pricePerGallon;
      const volumeInLiters = item.unit === 'bottle' ? 0.5 * item.quantity : 19 * item.quantity;

      return {
        id: generateId('item'),
        tapId: item.tapId,
        tapNumber: tap.tapNumber,
        waterType: tap.waterType,
        quantity: item.quantity,
        unit: item.unit,
        volumeInLiters,
        pricePerUnit,
        subtotal: pricePerUnit * item.quantity,
        status: 'pending',
      };
    });

    const totalAmount = items.reduce((sum, item) => sum + item.subtotal, 0);
    const totalVolume = items.reduce((sum, item) => sum + item.volumeInLiters, 0);

    if (user.wallet < totalAmount) {
      return null; // Insufficient balance
    }

    const transaction: Transaction = {
      id: generateId('txn'),
      userId: user.id,
      plantId: plant.id,
      plantName: plant.name,
      items,
      totalAmount,
      totalVolume,
      status: 'pending',
      currentItemIndex: 0,
      progress: 0,
      createdAt: new Date().toISOString(),
      paymentMethod: 'wallet',
      walletBalanceBefore: user.wallet,
    };

    set({ currentTransaction: transaction });
    return transaction;
  },

  startTransaction: () => {
    const { currentTransaction } = get();
    if (!currentTransaction) return;

    set({
      currentTransaction: {
        ...currentTransaction,
        status: 'in_progress',
        startedAt: new Date().toISOString(),
        items: currentTransaction.items.map((item, index) =>
          index === 0 ? { ...item, status: 'filling', startedAt: new Date().toISOString() } : item
        ),
      },
      isProcessing: true,
    });
  },

  updateItemProgress: (itemId: string, status: TransactionItem['status']) => {
    const { currentTransaction } = get();
    if (!currentTransaction) return;

    const updatedItems = currentTransaction.items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          status,
          completedAt: status === 'completed' ? new Date().toISOString() : item.completedAt,
        };
      }
      return item;
    });

    const completedCount = updatedItems.filter(i => i.status === 'completed').length;
    const progress = Math.round((completedCount / updatedItems.length) * 100);

    // Start next item if available
    if (status === 'completed') {
      const nextIndex = updatedItems.findIndex(i => i.status === 'pending');
      if (nextIndex !== -1) {
        updatedItems[nextIndex] = {
          ...updatedItems[nextIndex],
          status: 'filling',
          startedAt: new Date().toISOString(),
        };
      }
    }

    set({
      currentTransaction: {
        ...currentTransaction,
        items: updatedItems,
        progress,
        currentItemIndex: completedCount,
      },
    });
  },

  completeTransaction: () => {
    const { currentTransaction, transactions } = get();
    if (!currentTransaction) return;

    const user = useAuthStore.getState().user;
    if (!user) return;

    const completedTransaction: Transaction = {
      ...currentTransaction,
      status: 'completed',
      progress: 100,
      completedAt: new Date().toISOString(),
      walletBalanceAfter: user.wallet - currentTransaction.totalAmount,
    };

    // Deduct from wallet
    useAuthStore.getState().updateWallet(-currentTransaction.totalAmount);

    set({
      transactions: [completedTransaction, ...transactions],
      currentTransaction: null,
      isProcessing: false,
    });
  },

  cancelTransaction: () => {
    const { currentTransaction, transactions } = get();
    if (!currentTransaction) {
      set({ isProcessing: false });
      return;
    }

    const user = useAuthStore.getState().user;

    const cancelledTransaction: Transaction = {
      ...currentTransaction,
      status: 'cancelled',
      cancelledAt: new Date().toISOString(),
      walletBalanceAfter: user?.wallet || currentTransaction.walletBalanceBefore,
      items: currentTransaction.items.map(item =>
        item.status === 'filling' || item.status === 'pending'
          ? { ...item, status: 'cancelled' }
          : item
      ),
    };

    set({
      transactions: [cancelledTransaction, ...transactions],
      currentTransaction: null,
      isProcessing: false,
    });
  },

  getTransactionsByUser: (userId: string) => {
    return get().transactions.filter(t => t.userId === userId);
  },
}));
