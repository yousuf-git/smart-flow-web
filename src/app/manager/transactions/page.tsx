'use client';

import { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Calendar,
  Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';
import { EmptyState } from '@/components/shared/empty-state';
import { TransactionCard } from '@/components/features/transaction-card';
import { usePlantStore } from '@/stores/plant.store';
import { useTransactionStore } from '@/stores/transaction.store';
import { useAuthStore } from '@/stores/auth.store';
import { formatCurrency } from '@/lib/utils';
import { APP_CONFIG } from '@/config';

export default function ManagerTransactionsPage() {
  const { plants } = usePlantStore();
  const { transactions } = useTransactionStore();
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [plantFilter, setPlantFilter] = useState<string>('all');

  // Filter plants managed by this manager
  const managedPlants = useMemo(() => 
    plants.filter(p => p.managerId === user?.id || !p.managerId),
    [plants, user?.id]
  );

  // Filter transactions for managed plants
  const managedTransactions = useMemo(() => {
    let result = transactions.filter(t => 
      managedPlants.some(p => p.id === t.plantId)
    );

    if (statusFilter !== 'all') {
      result = result.filter(t => t.status === statusFilter);
    }

    if (plantFilter !== 'all') {
      result = result.filter(t => t.plantId === plantFilter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.id.toLowerCase().includes(query) ||
        t.plantName.toLowerCase().includes(query)
      );
    }

    return result.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [transactions, managedPlants, statusFilter, plantFilter, searchQuery]);

  const stats = useMemo(() => {
    const completed = managedTransactions.filter(t => t.status === 'completed');
    return {
      total: managedTransactions.length,
      completed: completed.length,
      revenue: completed.reduce((sum, t) => sum + t.totalAmount, 0),
      volume: completed.reduce((sum, t) => sum + t.totalVolume, 0),
    };
  }, [managedTransactions]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <FadeIn>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Transactions</h1>
            <p className="text-muted-foreground">
              View transactions from your managed plants
            </p>
          </div>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </FadeIn>

      {/* Stats */}
      <FadeIn delay={0.1}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </CardContent>
          </Card>
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4">
              <p className="text-sm text-green-600">Completed</p>
              <p className="text-2xl font-bold text-green-700">{stats.completed}</p>
            </CardContent>
          </Card>
          <Card className="border-sky-200 bg-sky-50">
            <CardContent className="p-4">
              <p className="text-sm text-sky-600">Revenue</p>
              <p className="text-2xl font-bold text-sky-700">
                {formatCurrency(stats.revenue, APP_CONFIG.currency.symbol)}
              </p>
            </CardContent>
          </Card>
          <Card className="border-purple-200 bg-purple-50">
            <CardContent className="p-4">
              <p className="text-sm text-purple-600">Volume</p>
              <p className="text-2xl font-bold text-purple-700">{stats.volume} L</p>
            </CardContent>
          </Card>
        </div>
      </FadeIn>

      {/* Filters */}
      <FadeIn delay={0.2}>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[150px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          <Select value={plantFilter} onValueChange={setPlantFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="All Plants" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Plants</SelectItem>
              {managedPlants.map((plant) => (
                <SelectItem key={plant.id} value={plant.id}>
                  {plant.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </FadeIn>

      {/* Transactions List */}
      {managedTransactions.length === 0 ? (
        <EmptyState
          icon={<Calendar className="h-12 w-12" />}
          title="No transactions found"
          description={searchQuery ? "Try adjusting your filters" : "Transactions will appear here"}
        />
      ) : (
        <FadeIn delay={0.3}>
          <StaggerContainer staggerDelay={0.03} className="space-y-3">
            {managedTransactions.map((transaction) => (
              <StaggerItem key={transaction.id}>
                <TransactionCard transaction={transaction} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </FadeIn>
      )}
    </div>
  );
}
