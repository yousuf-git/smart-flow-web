import { Transaction, WalletTransaction, Plant } from '@/types';

export const mockTransactions: Transaction[] = [
  {
    id: 'txn-001',
    userId: 'user-001',
    plantId: 'plant-001',
    plantName: 'Gulberg Water Station',
    items: [
      {
        id: 'item-001',
        tapId: 'plant-001-tap-01',
        tapNumber: 1,
        waterType: 'filtered',
        quantity: 3,
        unit: 'gallon',
        volumeInLiters: 57,
        pricePerUnit: 40,
        subtotal: 120,
        status: 'completed',
        startedAt: '2025-01-25T10:30:00Z',
        completedAt: '2025-01-25T10:35:00Z',
      },
      {
        id: 'item-002',
        tapId: 'plant-001-tap-02',
        tapNumber: 2,
        waterType: 'mineral',
        quantity: 2,
        unit: 'bottle',
        volumeInLiters: 1,
        pricePerUnit: 25,
        subtotal: 50,
        status: 'completed',
        startedAt: '2025-01-25T10:35:00Z',
        completedAt: '2025-01-25T10:36:00Z',
      },
    ],
    totalAmount: 170,
    totalVolume: 58,
    status: 'completed',
    currentItemIndex: 2,
    progress: 100,
    createdAt: '2025-01-25T10:28:00Z',
    startedAt: '2025-01-25T10:30:00Z',
    completedAt: '2025-01-25T10:36:00Z',
    paymentMethod: 'wallet',
    walletBalanceBefore: 2670,
    walletBalanceAfter: 2500,
  },
  {
    id: 'txn-002',
    userId: 'user-001',
    plantId: 'plant-003',
    plantName: 'Model Town Central',
    items: [
      {
        id: 'item-003',
        tapId: 'plant-003-tap-01',
        tapNumber: 1,
        waterType: 'filtered',
        quantity: 5,
        unit: 'gallon',
        volumeInLiters: 95,
        pricePerUnit: 30,
        subtotal: 150,
        status: 'completed',
        startedAt: '2025-01-24T14:20:00Z',
        completedAt: '2025-01-24T14:28:00Z',
      },
    ],
    totalAmount: 150,
    totalVolume: 95,
    status: 'completed',
    currentItemIndex: 1,
    progress: 100,
    createdAt: '2025-01-24T14:18:00Z',
    startedAt: '2025-01-24T14:20:00Z',
    completedAt: '2025-01-24T14:28:00Z',
    paymentMethod: 'wallet',
    walletBalanceBefore: 2820,
    walletBalanceAfter: 2670,
  },
  {
    id: 'txn-003',
    userId: 'user-001',
    plantId: 'plant-002',
    plantName: 'DHA Phase 5 Water Point',
    items: [
      {
        id: 'item-004',
        tapId: 'plant-002-tap-01',
        tapNumber: 1,
        waterType: 'filtered',
        quantity: 2,
        unit: 'gallon',
        volumeInLiters: 38,
        pricePerUnit: 38,
        subtotal: 76,
        status: 'completed',
        startedAt: '2025-01-23T09:15:00Z',
        completedAt: '2025-01-23T09:19:00Z',
      },
      {
        id: 'item-005',
        tapId: 'plant-002-tap-03',
        tapNumber: 3,
        waterType: 'alkaline',
        quantity: 4,
        unit: 'bottle',
        volumeInLiters: 2,
        pricePerUnit: 40,
        subtotal: 160,
        status: 'completed',
        startedAt: '2025-01-23T09:19:00Z',
        completedAt: '2025-01-23T09:21:00Z',
      },
    ],
    totalAmount: 236,
    totalVolume: 40,
    status: 'completed',
    currentItemIndex: 2,
    progress: 100,
    createdAt: '2025-01-23T09:12:00Z',
    startedAt: '2025-01-23T09:15:00Z',
    completedAt: '2025-01-23T09:21:00Z',
    paymentMethod: 'wallet',
    walletBalanceBefore: 3056,
    walletBalanceAfter: 2820,
  },
  {
    id: 'txn-004',
    userId: 'user-002',
    plantId: 'plant-001',
    plantName: 'Gulberg Water Station',
    items: [
      {
        id: 'item-006',
        tapId: 'plant-001-tap-01',
        tapNumber: 1,
        waterType: 'filtered',
        quantity: 4,
        unit: 'gallon',
        volumeInLiters: 76,
        pricePerUnit: 40,
        subtotal: 160,
        status: 'completed',
        startedAt: '2025-01-25T16:45:00Z',
        completedAt: '2025-01-25T16:52:00Z',
      },
    ],
    totalAmount: 160,
    totalVolume: 76,
    status: 'completed',
    currentItemIndex: 1,
    progress: 100,
    createdAt: '2025-01-25T16:42:00Z',
    startedAt: '2025-01-25T16:45:00Z',
    completedAt: '2025-01-25T16:52:00Z',
    paymentMethod: 'wallet',
    walletBalanceBefore: 1960,
    walletBalanceAfter: 1800,
  },
  {
    id: 'txn-005',
    userId: 'user-003',
    plantId: 'plant-002',
    plantName: 'DHA Phase 5 Water Point',
    items: [
      {
        id: 'item-007',
        tapId: 'plant-002-tap-01',
        tapNumber: 1,
        waterType: 'filtered',
        quantity: 3,
        unit: 'gallon',
        volumeInLiters: 57,
        pricePerUnit: 38,
        subtotal: 114,
        status: 'completed',
        startedAt: '2025-01-26T08:30:00Z',
        completedAt: '2025-01-26T08:36:00Z',
      },
    ],
    totalAmount: 114,
    totalVolume: 57,
    status: 'completed',
    currentItemIndex: 1,
    progress: 100,
    createdAt: '2025-01-26T08:28:00Z',
    startedAt: '2025-01-26T08:30:00Z',
    completedAt: '2025-01-26T08:36:00Z',
    paymentMethod: 'wallet',
    walletBalanceBefore: 3314,
    walletBalanceAfter: 3200,
  },
  {
    id: 'txn-006',
    userId: 'user-001',
    plantId: 'plant-001',
    plantName: 'Gulberg Water Station',
    items: [
      {
        id: 'item-008',
        tapId: 'plant-001-tap-01',
        tapNumber: 1,
        waterType: 'filtered',
        quantity: 2,
        unit: 'gallon',
        volumeInLiters: 38,
        pricePerUnit: 40,
        subtotal: 80,
        status: 'cancelled',
        startedAt: '2025-01-22T11:00:00Z',
        completedAt: undefined,
      },
    ],
    totalAmount: 80,
    totalVolume: 38,
    status: 'cancelled',
    currentItemIndex: 0,
    progress: 25,
    createdAt: '2025-01-22T10:58:00Z',
    startedAt: '2025-01-22T11:00:00Z',
    cancelledAt: '2025-01-22T11:02:00Z',
    paymentMethod: 'wallet',
    walletBalanceBefore: 3056,
    walletBalanceAfter: 3056,
  },
];

export const mockWalletTransactions: WalletTransaction[] = [
  {
    id: 'wt-001',
    userId: 'user-001',
    type: 'credit',
    amount: 1000,
    description: 'Wallet top-up via JazzCash',
    balanceBefore: 2056,
    balanceAfter: 3056,
    createdAt: '2025-01-20T12:00:00Z',
  },
  {
    id: 'wt-002',
    userId: 'user-001',
    type: 'debit',
    amount: 236,
    description: 'Water purchase at DHA Phase 5 Water Point',
    relatedTransactionId: 'txn-003',
    balanceBefore: 3056,
    balanceAfter: 2820,
    createdAt: '2025-01-23T09:21:00Z',
  },
  {
    id: 'wt-003',
    userId: 'user-001',
    type: 'debit',
    amount: 150,
    description: 'Water purchase at Model Town Central',
    relatedTransactionId: 'txn-002',
    balanceBefore: 2820,
    balanceAfter: 2670,
    createdAt: '2025-01-24T14:28:00Z',
  },
  {
    id: 'wt-004',
    userId: 'user-001',
    type: 'debit',
    amount: 170,
    description: 'Water purchase at Gulberg Water Station',
    relatedTransactionId: 'txn-001',
    balanceBefore: 2670,
    balanceAfter: 2500,
    createdAt: '2025-01-25T10:36:00Z',
  },
  {
    id: 'wt-005',
    userId: 'user-002',
    type: 'credit',
    amount: 2000,
    description: 'Wallet top-up via Easypaisa',
    balanceBefore: 0,
    balanceAfter: 2000,
    createdAt: '2025-01-24T09:00:00Z',
  },
  {
    id: 'wt-006',
    userId: 'user-002',
    type: 'debit',
    amount: 160,
    description: 'Water purchase at Gulberg Water Station',
    relatedTransactionId: 'txn-004',
    balanceBefore: 1960,
    balanceAfter: 1800,
    createdAt: '2025-01-25T16:52:00Z',
  },
];

// Get transactions by user
export const getTransactionsByUser = (userId: string): Transaction[] => {
  return mockTransactions.filter(txn => txn.userId === userId);
};

// Get transactions by plant
export const getTransactionsByPlant = (plantId: string): Transaction[] => {
  return mockTransactions.filter(txn => txn.plantId === plantId);
};

// Get wallet transactions by user
export const getWalletTransactionsByUser = (userId: string): WalletTransaction[] => {
  return mockWalletTransactions.filter(wt => wt.userId === userId);
};

// Get recent transactions
export const getRecentTransactions = (limit: number = 10): Transaction[] => {
  return [...mockTransactions]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
};

// Stats for dashboard
export const getDashboardStats = (transactions?: Transaction[], plants?: Plant[]) => {
  const txns = transactions || mockTransactions;
  const totalTransactions = txns.filter(t => t.status === 'completed').length;
  const totalRevenue = txns
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.totalAmount, 0);
  const totalVolume = txns
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.totalVolume, 0);
  const totalLiters = totalVolume;

  // Monthly revenue data with transactions
  const revenueByMonth = [
    { month: 'Aug', revenue: 45000, transactions: 320 },
    { month: 'Sep', revenue: 52000, transactions: 380 },
    { month: 'Oct', revenue: 48000, transactions: 350 },
    { month: 'Nov', revenue: 61000, transactions: 420 },
    { month: 'Dec', revenue: 55000, transactions: 390 },
    { month: 'Jan', revenue: Math.round(totalRevenue * 0.3) || 68000, transactions: totalTransactions || 480 },
  ];

  const transactionsByMonth = [
    { month: 'Aug', count: 320 },
    { month: 'Sep', count: 380 },
    { month: 'Oct', count: 350 },
    { month: 'Nov', count: 420 },
    { month: 'Dec', count: 390 },
    { month: 'Jan', count: totalTransactions || 480 },
  ];

  const waterTypeBreakdown = [
    { name: 'Normal', value: 65, fill: '#0ea5e9' },
    { name: 'Mineral', value: 25, fill: '#22c55e' },
    { name: 'Alkaline', value: 10, fill: '#a855f7' },
  ];

  const dailyUsage = [
    { day: 'Mon', volume: 850 },
    { day: 'Tue', volume: 920 },
    { day: 'Wed', volume: 780 },
    { day: 'Thu', volume: 1050 },
    { day: 'Fri', volume: 1200 },
    { day: 'Sat', volume: 1450 },
    { day: 'Sun', volume: 1100 },
  ];

  return {
    totalTransactions,
    totalRevenue,
    totalVolume,
    totalLiters,
    averageTransactionValue: totalTransactions > 0 ? Math.round(totalRevenue / totalTransactions) : 0,
    revenueByMonth,
    transactionsByMonth,
    waterTypeBreakdown,
    dailyUsage,
  };
};

// Chart data for analytics
export const getMonthlyRevenueData = () => {
  return [
    { month: 'Aug', revenue: 45000, transactions: 320 },
    { month: 'Sep', revenue: 52000, transactions: 380 },
    { month: 'Oct', revenue: 48000, transactions: 350 },
    { month: 'Nov', revenue: 61000, transactions: 420 },
    { month: 'Dec', revenue: 55000, transactions: 390 },
    { month: 'Jan', revenue: 68000, transactions: 480 },
  ];
};

export const getWaterTypeDistribution = () => {
  return [
    { name: 'Filtered', value: 65, fill: '#0ea5e9' },
    { name: 'Mineral', value: 25, fill: '#22c55e' },
    { name: 'Alkaline', value: 10, fill: '#a855f7' },
  ];
};

export const getDailyUsageData = () => {
  return [
    { day: 'Mon', usage: 850 },
    { day: 'Tue', usage: 920 },
    { day: 'Wed', usage: 780 },
    { day: 'Thu', usage: 1050 },
    { day: 'Fri', usage: 1200 },
    { day: 'Sat', usage: 1450 },
    { day: 'Sun', usage: 1100 },
  ];
};
