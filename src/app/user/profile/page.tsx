'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  User, 
  Wallet, 
  CreditCard, 
  History, 
  Settings, 
  LogOut,
  ChevronRight,
  Bell,
  Shield,
  HelpCircle,
  Phone,
  Plus,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';
import { WalletCard } from '@/components/shared/wallet-card';
import { useAuthStore } from '@/stores/auth.store';
import { formatCurrency, formatDate, getInitials } from '@/lib/utils';
import { APP_CONFIG } from '@/config';
import Link from 'next/link';

const menuItems = [
  {
    icon: Bell,
    label: 'Notifications',
    href: '/user/notifications',
    badge: 3,
  },
  {
    icon: History,
    label: 'Transaction History',
    href: '/user/history',
  },
  {
    icon: Shield,
    label: 'Privacy & Security',
    href: '/user/security',
  },
  {
    icon: HelpCircle,
    label: 'Help & Support',
    href: '/user/support',
  },
  {
    icon: Phone,
    label: 'Contact Us',
    href: '/user/contact',
  },
];

export default function UserProfilePage() {
  const router = useRouter();
  const { user, logout, updateWallet } = useAuthStore();
  const [showTopupDialog, setShowTopupDialog] = useState(false);
  const [topupAmount, setTopupAmount] = useState('');
  const [isTopupLoading, setIsTopupLoading] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleTopup = async () => {
    const amount = parseFloat(topupAmount);
    if (isNaN(amount) || amount <= 0) return;

    setIsTopupLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    updateWallet(amount);
    setIsTopupLoading(false);
    setShowTopupDialog(false);
    setTopupAmount('');
  };



  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen pb-24 safe-area-top">
      {/* Header */}
      <div className="bg-gradient-to-br from-sky-500 to-blue-600 px-4 pt-8 pb-20">
        <FadeIn>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 border-2 border-white shadow-lg">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="bg-white text-sky-600 text-lg">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="text-white">
              <h1 className="text-xl font-bold">{user.name}</h1>
              <p className="text-sky-100">{user.email}</p>
              <p className="text-sm text-sky-200">{user.phone}</p>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Wallet Card - Overlapping */}
      <div className="px-4 -mt-12">
        <FadeIn delay={0.1}>
          <WalletCard 
            balance={user.wallet} 
          />
        </FadeIn>
      </div>



      {/* Menu Items */}
      <div className="px-4 pb-6">
        <FadeIn delay={0.3}>
          <Card>
            <CardContent className="p-0">
              {menuItems.map((item, index) => (
                <Link key={item.label} href={item.href}>
                  <motion.div
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="p-2 rounded-full bg-muted">
                      <item.icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <span className="flex-1 font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-sky-100 text-sky-600">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </motion.div>
                  {index < menuItems.length - 1 && <Separator />}
                </Link>
              ))}
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      {/* Logout Button */}
      <div className="px-4">
        <FadeIn delay={0.4}>
          <Button 
            variant="outline" 
            className="w-full text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5 mr-2" />
            Logout
          </Button>
        </FadeIn>
      </div>

      {/* App Version */}
      <div className="text-center py-6">
        <p className="text-xs text-muted-foreground">
           {APP_CONFIG.name} v1.0.0
        </p>
      </div>

      {/* Top-up Dialog */}
      <Dialog open={showTopupDialog} onOpenChange={setShowTopupDialog}>
        <DialogContent className="mx-4">
          <DialogHeader>
            <DialogTitle>Top-up Wallet</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="amount">Amount ({APP_CONFIG.currency.code})</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={topupAmount}
              onChange={(e) => setTopupAmount(e.target.value)}
              className="mt-2"
            />
            <div className="flex flex-wrap gap-2 mt-4">
              {[100, 500, 1000, 2000].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  size="sm"
                  onClick={() => setTopupAmount(amount.toString())}
                >
                  {formatCurrency(amount, APP_CONFIG.currency.symbol)}
                </Button>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTopupDialog(false)}>
              Cancel
            </Button>
            <Button 
              variant="gradient" 
              onClick={handleTopup}
              disabled={!topupAmount || isTopupLoading}
            >
              {isTopupLoading ? 'Processing...' : 'Top-up'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
