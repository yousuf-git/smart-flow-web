'use client';

import { useMemo } from 'react';
import { 
  LayoutDashboard, 
  Droplets, 
  Users, 
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  AlertTriangle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  RevenueChart, 
  TransactionsChart, 
  WaterTypeChart,
  DailyUsageChart,
  StatCard 
} from '@/components/features/charts';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';
import { PlantCard } from '@/components/features/plant-card';
import { TransactionCard } from '@/components/features/transaction-card';
import { usePlantStore } from '@/stores/plant.store';
import { useTransactionStore } from '@/stores/transaction.store';
import { formatCurrency } from '@/lib/utils';
import { APP_CONFIG } from '@/config';
import { getDashboardStats } from '@/data/transactions.data';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const { plants } = usePlantStore();
  const { transactions } = useTransactionStore();

  const stats = useMemo(() => getDashboardStats(transactions, plants), [transactions, plants]);

  const operationalPlants = plants.filter(p => p.status === 'operational');
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const alertPlants = plants.filter(p => 
    p.status === 'maintenance' || p.status === 'offline'
  );

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <FadeIn>
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your water filtration network
          </p>
        </div>
      </FadeIn>

      {/* Stats Grid */}
      <StaggerContainer staggerDelay={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StaggerItem>
          <StatCard
            title="Total Revenue"
            value={formatCurrency(stats.totalRevenue, APP_CONFIG.currency.symbol)}
            trend={{ value: 12.5, isPositive: true }}
            icon={<DollarSign className="h-5 w-5" />}
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            title="Total Water Sold"
            value={`${stats.totalLiters.toLocaleString()} L`}
            trend={{ value: 8.2, isPositive: true }}
            icon={<Droplets className="h-5 w-5" />}
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            title="Active Plants"
            value={`${operationalPlants.length}/${plants.length}`}
            icon={<Activity className="h-5 w-5" />}
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            title="Total Transactions"
            value={stats.totalTransactions.toString()}
            trend={{ value: 15.3, isPositive: true }}
            icon={<TrendingUp className="h-5 w-5" />}
          />
        </StaggerItem>
      </StaggerContainer>

      {/* Charts Row */}
      <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StaggerItem>
          <RevenueChart data={stats.revenueByMonth} />
        </StaggerItem>
        <StaggerItem>
          <TransactionsChart data={stats.transactionsByMonth} />
        </StaggerItem>
      </StaggerContainer>

      {/* Secondary Stats Row */}
      <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StaggerItem>
          <WaterTypeChart data={stats.waterTypeBreakdown} />
        </StaggerItem>
        <StaggerItem className="lg:col-span-2">
          <DailyUsageChart data={stats.dailyUsage} />
        </StaggerItem>
      </StaggerContainer>

      {/* Alerts Section */}
      {alertPlants.length > 0 && (
        <FadeIn>
          <Card className="border-orange-200 bg-orange-50">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                <CardTitle className="text-orange-700">Attention Required</CardTitle>
              </div>
              <CardDescription className="text-orange-600">
                {alertPlants.length} plant{alertPlants.length > 1 ? 's' : ''} need your attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {alertPlants.slice(0, 3).map((plant) => (
                  <PlantCard key={plant.id} plant={plant} compact />
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      )}

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FadeIn delay={0.2}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest activity across all plants</CardDescription>
              </div>
              <Link href="/admin/transactions">
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowUpRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentTransactions.map((transaction) => (
                <TransactionCard key={transaction.id} transaction={transaction} />
              ))}
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.3}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Plant Status</CardTitle>
                <CardDescription>Overview of plant operations</CardDescription>
              </div>
              <Link href="/admin/plants">
                <Button variant="ghost" size="sm">
                  Manage
                  <ArrowUpRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {plants.slice(0, 4).map((plant) => (
                <PlantCard key={plant.id} plant={plant} compact />
              ))}
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
