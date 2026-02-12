'use client';

import { useMemo } from 'react';
import { 
  Droplets, 
  TrendingUp,
  AlertTriangle,
  Activity,
  ArrowUpRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatCard, DailyUsageChart, WaterTypeChart } from '@/components/features/charts';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';
import { PlantCard } from '@/components/features/plant-card';
import { TransactionCard } from '@/components/features/transaction-card';
import { usePlantStore } from '@/stores/plant.store';
import { useTransactionStore } from '@/stores/transaction.store';
import { useAuthStore } from '@/stores/auth.store';
import { formatCurrency } from '@/lib/utils';
import { APP_CONFIG } from '@/config';
import { getDashboardStats } from '@/data/transactions.data';
import Link from 'next/link';

export default function ManagerDashboardPage() {
  const { plants } = usePlantStore();
  const { transactions } = useTransactionStore();
  const { user } = useAuthStore();

  // In a real app, managers would only see plants they're assigned to
  const managedPlants = plants.filter(p => 
    p.managerId === user?.id || !p.managerId // Show unassigned plants too for demo
  );

  const managedTransactions = transactions.filter(t => 
    managedPlants.some(p => p.id === t.plantId)
  );

  const stats = useMemo(() => getDashboardStats(managedTransactions, managedPlants), [managedTransactions, managedPlants]);

  const operationalPlants = managedPlants.filter(p => p.status === 'operational');
  const recentTransactions = [...managedTransactions]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const alertPlants = managedPlants.filter(p => p.status === 'maintenance');

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <FadeIn>
        <div>
          <h1 className="text-2xl font-bold">Manager Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your managed plants
          </p>
        </div>
      </FadeIn>

      {/* Stats Grid */}
      <StaggerContainer staggerDelay={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StaggerItem>
          <StatCard
            title="Managed Plants"
            value={managedPlants.length.toString()}
            icon={<Droplets className="h-5 w-5" />}
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            title="Operational"
            value={operationalPlants.length.toString()}
            icon={<Activity className="h-5 w-5" />}
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            title="Today's Revenue"
            value={formatCurrency(stats.revenueByMonth[stats.revenueByMonth.length - 1]?.revenue || 0, APP_CONFIG.currency.symbol)}
            icon={<TrendingUp className="h-5 w-5" />}
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            title="Today's Volume"
            value={`${stats.dailyUsage[stats.dailyUsage.length - 1]?.volume || 0} L`}
            icon={<Droplets className="h-5 w-5" />}
          />
        </StaggerItem>
      </StaggerContainer>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FadeIn delay={0.1} className="lg:col-span-2">
          <DailyUsageChart data={stats.dailyUsage} />
        </FadeIn>
        <FadeIn delay={0.15}>
          <WaterTypeChart data={stats.waterTypeBreakdown} />
        </FadeIn>
      </div>

      {/* Alerts */}
      {alertPlants.length > 0 && (
        <FadeIn delay={0.2}>
          <Card className="border-orange-200 bg-orange-50">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                <CardTitle className="text-orange-700">Attention Required</CardTitle>
              </div>
              <CardDescription className="text-orange-600">
                {alertPlants.length} plant{alertPlants.length > 1 ? 's' : ''} need maintenance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {alertPlants.map((plant) => (
                  <PlantCard key={plant.id} plant={plant} compact />
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      )}

      {/* Plants & Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FadeIn delay={0.25}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>My Plants</CardTitle>
                <CardDescription>Plants under your management</CardDescription>
              </div>
              <Link href="/manager/plants">
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowUpRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {managedPlants.slice(0, 4).map((plant) => (
                <PlantCard key={plant.id} plant={plant} compact />
              ))}
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.3}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest activity at your plants</CardDescription>
              </div>
              <Link href="/manager/transactions">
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
      </div>
    </div>
  );
}
