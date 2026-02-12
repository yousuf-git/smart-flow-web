'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { History, Calendar, TrendingUp, Droplets } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TransactionCard } from '@/components/features/transaction-card';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';
import { EmptyState } from '@/components/shared/empty-state';
import { useTransactionStore } from '@/stores/transaction.store';
import { useAuthStore } from '@/stores/auth.store';
import { formatCurrency } from '@/lib/utils';
import { APP_CONFIG } from '@/config';

export default function UserHistoryPage() {
  const { transactions } = useTransactionStore();
  const { user } = useAuthStore();

  const userTransactions = useMemo(() => {
    return transactions
      .filter(t => t.userId === user?.id)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [transactions, user?.id]);

  const completedTransactions = useMemo(() => 
    userTransactions.filter(t => t.status === 'completed'),
    [userTransactions]
  );

  const pendingTransactions = useMemo(() =>
    userTransactions.filter(t => ['pending', 'in-progress'].includes(t.status)),
    [userTransactions]
  );

  const stats = useMemo(() => {
    const completed = completedTransactions;
    return {
      totalSpent: completed.reduce((sum, t) => sum + t.totalAmount, 0),
      totalLiters: completed.reduce((sum, t) => sum + t.totalVolume, 0),
      transactionCount: completed.length,
    };
  }, [completedTransactions]);

  return (
    <div className="min-h-screen pb-24 safe-area-top">
      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <FadeIn>
          <h1 className="text-2xl font-bold mb-1">Transaction History</h1>
          <p className="text-muted-foreground text-sm">
            View all your past transactions
          </p>
        </FadeIn>
      </div>

      {/* Stats Summary */}
      <div className="px-4 py-4">
        <FadeIn delay={0.1}>
          <Card className="bg-gradient-to-br from-sky-500 to-blue-600 text-white overflow-hidden">
            <CardContent className="p-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-sky-100 text-xs mb-1">Total Spent</p>
                  <p className="text-xl font-bold">
                    {formatCurrency(stats.totalSpent, APP_CONFIG.currency.symbol)}
                  </p>
                </div>
                <div className="text-center border-l border-r border-white/20">
                  <p className="text-sky-100 text-xs mb-1">Total Water</p>
                  <p className="text-xl font-bold">{stats.totalLiters}L</p>
                </div>
                <div className="text-center">
                  <p className="text-sky-100 text-xs mb-1">Transactions</p>
                  <p className="text-xl font-bold">{stats.transactionCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      {/* Transactions List */}
      <div className="px-4">
        <FadeIn delay={0.2}>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="w-full mb-4">
              <TabsTrigger value="all" className="flex-1">
                All
              </TabsTrigger>
              <TabsTrigger value="completed" className="flex-1">
                Completed
              </TabsTrigger>
              <TabsTrigger value="pending" className="flex-1">
                Pending
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              {userTransactions.length === 0 ? (
                <EmptyState
                  icon={<History className="h-12 w-12" />}
                  title="No transactions yet"
                  description="Your transaction history will appear here after your first purchase"
                />
              ) : (
                <StaggerContainer staggerDelay={0.05} className="space-y-3">
                  {userTransactions.map((transaction) => (
                    <StaggerItem key={transaction.id}>
                      <TransactionCard transaction={transaction} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </TabsContent>

            <TabsContent value="completed">
              {completedTransactions.length === 0 ? (
                <EmptyState
                  icon={<Droplets className="h-12 w-12" />}
                  title="No completed transactions"
                  description="Completed transactions will appear here"
                />
              ) : (
                <StaggerContainer staggerDelay={0.05} className="space-y-3">
                  {completedTransactions.map((transaction) => (
                    <StaggerItem key={transaction.id}>
                      <TransactionCard transaction={transaction} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </TabsContent>

            <TabsContent value="pending">
              {pendingTransactions.length === 0 ? (
                <EmptyState
                  icon={<Calendar className="h-12 w-12" />}
                  title="No pending transactions"
                  description="Active transactions will appear here"
                />
              ) : (
                <StaggerContainer staggerDelay={0.05} className="space-y-3">
                  {pendingTransactions.map((transaction) => (
                    <StaggerItem key={transaction.id}>
                      <TransactionCard transaction={transaction} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </TabsContent>
          </Tabs>
        </FadeIn>
      </div>
    </div>
  );
}
