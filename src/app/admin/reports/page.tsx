'use client';

import { useMemo } from 'react';
import { 
  FileText, 
  Download, 
  Calendar,
  TrendingUp,
  Droplets,
  DollarSign,
  Users,
  BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  RevenueChart, 
  TransactionsChart, 
  WaterTypeChart,
  DailyUsageChart,
} from '@/components/features/charts';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';
import { usePlantStore } from '@/stores/plant.store';
import { useTransactionStore } from '@/stores/transaction.store';
import { formatCurrency } from '@/lib/utils';
import { APP_CONFIG } from '@/config';
import { getDashboardStats } from '@/data/transactions.data';

export default function AdminReportsPage() {
  const { plants } = usePlantStore();
  const { transactions } = useTransactionStore();

  const stats = useMemo(() => getDashboardStats(transactions, plants), [transactions, plants]);

  const completedTransactions = transactions.filter(t => t.status === 'completed');
  
  const reportStats = useMemo(() => ({
    totalRevenue: completedTransactions.reduce((sum, t) => sum + t.totalAmount, 0),
    totalVolume: completedTransactions.reduce((sum, t) => sum + t.totalVolume, 0),
    avgTransaction: completedTransactions.length > 0 
      ? completedTransactions.reduce((sum, t) => sum + t.totalAmount, 0) / completedTransactions.length 
      : 0,
    uniqueUsers: new Set(completedTransactions.map(t => t.userId)).size,
  }), [completedTransactions]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <FadeIn>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Reports & Analytics</h1>
            <p className="text-muted-foreground">
              Comprehensive insights and data analysis
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Select defaultValue="30days">
              <SelectTrigger className="w-[150px]">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Time period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="90days">Last 90 days</SelectItem>
                <SelectItem value="1year">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </FadeIn>

      {/* Summary Stats */}
      <StaggerContainer staggerDelay={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StaggerItem>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-green-100">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(reportStats.totalRevenue, APP_CONFIG.currency.symbol)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>
        <StaggerItem>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-sky-100">
                  <Droplets className="h-6 w-6 text-sky-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Water Dispensed</p>
                  <p className="text-2xl font-bold">{reportStats.totalVolume.toLocaleString()} L</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>
        <StaggerItem>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-purple-100">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Transaction</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(reportStats.avgTransaction, APP_CONFIG.currency.symbol)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>
        <StaggerItem>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-orange-100">
                  <Users className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                  <p className="text-2xl font-bold">{reportStats.uniqueUsers}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>
      </StaggerContainer>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FadeIn delay={0.1}>
          <RevenueChart data={stats.revenueByMonth} />
        </FadeIn>
        <FadeIn delay={0.15}>
          <TransactionsChart data={stats.transactionsByMonth} />
        </FadeIn>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FadeIn delay={0.2}>
          <WaterTypeChart data={stats.waterTypeBreakdown} />
        </FadeIn>
        <FadeIn delay={0.25} className="lg:col-span-2">
          <DailyUsageChart data={stats.dailyUsage} />
        </FadeIn>
      </div>

      {/* Top Performing Plants */}
      <FadeIn delay={0.3}>
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Plants</CardTitle>
            <CardDescription>Plants ranked by revenue</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {plants.slice(0, 5).map((plant, index) => {
                const plantTransactions = completedTransactions.filter(t => t.plantId === plant.id);
                const revenue = plantTransactions.reduce((sum, t) => sum + t.totalAmount, 0);
                const volume = plantTransactions.reduce((sum, t) => sum + t.totalVolume, 0);
                const maxRevenue = Math.max(...plants.map(p => 
                  completedTransactions.filter(t => t.plantId === p.id).reduce((sum, t) => sum + t.totalAmount, 0)
                ));
                const percentage = maxRevenue > 0 ? (revenue / maxRevenue) * 100 : 0;

                return (
                  <div key={plant.id} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center font-bold text-sky-600">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <p className="font-medium">{plant.name}</p>
                        <span className="text-sm font-medium">
                          {formatCurrency(revenue, APP_CONFIG.currency.symbol)}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-sky-500 rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground w-16">
                          {volume.toLocaleString()} L
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
}
