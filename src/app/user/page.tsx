'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  QrCode, 
  History, 
  MapPin, 
  ArrowRight, 
  Droplets,
  TrendingUp 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { WalletCard } from '@/components/shared/wallet-card';
import { TransactionCard } from '@/components/features/transaction-card';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';
import { useAuthStore } from '@/stores/auth.store';
import { useTransactionStore } from '@/stores/transaction.store';
import { getInitials } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { APP_CONFIG } from '@/config';

export default function UserHomePage() {
  const { user } = useAuthStore();
  const { transactions } = useTransactionStore();

  const userTransactions = transactions
    .filter((t) => t.userId === user?.id)
    .slice(0, 3);

  const quickActions = [
    {
      icon: QrCode,
      label: 'Scan QR',
      description: 'Start a purchase',
      href: '/user/scan',
      gradient: 'from-sky-500 to-cyan-500',
    },
    {
      icon: MapPin,
      label: 'Find Plants',
      description: 'Near you',
      href: '/user/plants',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: History,
      label: 'History',
      description: 'View all',
      href: '/user/history',
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <div className="px-4 py-6 safe-area-top">
      {/* Header */}
      <FadeIn>
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-muted-foreground text-sm">Welcome back,</p>
            <h1 className="text-2xl font-bold">{user?.name?.split(' ')[0]} 👋</h1>
          </div>
          <Link href="/user/profile">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="text-lg">
                {user?.name ? getInitials(user.name) : 'U'}
              </AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </FadeIn>

      {/* Wallet */}
      <FadeIn delay={0.1}>
        <WalletCard balance={user?.wallet || 0} className="mb-6" />
      </FadeIn>

      {/* Quick Actions */}
      <FadeIn delay={0.2}>
        <h2 className="font-semibold mb-3">Quick Actions</h2>
      </FadeIn>
      
      <StaggerContainer staggerDelay={0.1} className="grid grid-cols-3 gap-3 mb-6">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <StaggerItem key={action.label}>
              <Link href={action.href}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="p-4 text-center">
                      <div
                        className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${action.gradient} mb-2`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <p className="font-medium text-sm">{action.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {action.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Main CTA */}
      <FadeIn delay={0.3}>
        <Link href="/user/scan">
          <motion.div
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-500 p-6 text-white mb-6"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1">Get Fresh Water</h3>
                <p className="text-white/80 text-sm">
                  Scan QR code at any {APP_CONFIG.name} station
                </p>
              </div>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <QrCode className="h-8 w-8" />
              </div>
            </div>
          </motion.div>
        </Link>
      </FadeIn>

      {/* Recent Transactions */}
      <FadeIn delay={0.4}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Recent Transactions</h2>
          <Link href="/user/history">
            <Button variant="ghost" size="sm" className="gap-1">
              See All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </FadeIn>

      <StaggerContainer staggerDelay={0.1} className="space-y-3">
        {userTransactions.length > 0 ? (
          userTransactions.map((transaction) => (
            <StaggerItem key={transaction.id}>
              <TransactionCard transaction={transaction} />
            </StaggerItem>
          ))
        ) : (
          <StaggerItem>
            <Card className="p-8 text-center">
              <Droplets className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
              <p className="text-muted-foreground">No transactions yet</p>
              <p className="text-sm text-muted-foreground">
                Scan a QR code to make your first purchase
              </p>
            </Card>
          </StaggerItem>
        )}
      </StaggerContainer>

      {/* Stats Preview */}
      <FadeIn delay={0.5}>
        <Card className="mt-6">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-green-100">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-semibold">Your Water Stats</p>
                <p className="text-sm text-muted-foreground">This month</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-sky-600">
                  {userTransactions.filter((t) => t.status === 'completed').length}
                </p>
                <p className="text-xs text-muted-foreground">Purchases</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyan-600">
                  {userTransactions
                    .filter((t) => t.status === 'completed')
                    .reduce((sum, t) => sum + t.totalVolume, 0)}L
                </p>
                <p className="text-xs text-muted-foreground">Water</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {userTransactions.filter((t) => t.status === 'completed').length * 2}
                </p>
                <p className="text-xs text-muted-foreground">Bottles Saved</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
}
