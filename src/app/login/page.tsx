'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Shield, Building2, User, ArrowRight, CheckCircle } from 'lucide-react';
import { Logo } from '@/components/shared/logo';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuthStore } from '@/stores/auth.store';
import { demoAccounts } from '@/data';
import { UserRole } from '@/types';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/shared/animations';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const roleIcons = {
    admin: Shield,
    manager: Building2,
    user: User,
  };

  const roleColors = {
    admin: 'from-purple-500 to-indigo-500',
    manager: 'from-sky-500 to-cyan-500',
    user: 'from-green-500 to-emerald-500',
  };

  const handleLogin = async (email: string, role: UserRole) => {
    setSelectedRole(role);
    const success = await login(email, role);
    if (success) {
      // Redirect based on role
      switch (role) {
        case 'admin':
          router.push('/admin');
          break;
        case 'manager':
          router.push('/manager');
          break;
        case 'user':
          router.push('/user');
          break;
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-sky-50 via-white to-cyan-50">
      {/* Background decorations */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-sky-200 rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200 rounded-full blur-3xl opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20" />
      </div>

      <FadeIn>
        <Logo size="xl" className="justify-center mb-4" />
        <p className="text-center text-muted-foreground mb-8">
          Smart Water Filter Plant Management System
        </p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <h1 className="text-2xl font-bold text-center mb-2">Welcome Back</h1>
        <p className="text-muted-foreground text-center mb-8">
          Select a demo account to continue
        </p>
      </FadeIn>

      <StaggerContainer staggerDelay={0.1} className="w-full max-w-md space-y-4">
        {demoAccounts.map((account) => {
          const Icon = roleIcons[account.role];
          const isSelected = selectedRole === account.role;

          return (
            <StaggerItem key={account.role}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className={`cursor-pointer transition-all duration-300 overflow-hidden ${
                    isSelected
                      ? 'ring-2 ring-sky-500 shadow-lg'
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => handleLogin(account.email, account.role)}
                >
                  <CardContent className="p-0">
                    <div className="flex items-center">
                      {/* Icon section */}
                      <div
                        className={`flex items-center justify-center w-20 h-24 bg-gradient-to-br ${roleColors[account.role]}`}
                      >
                        <Icon className="h-8 w-8 text-white" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">{account.name}</h3>
                            <p className="text-sm text-muted-foreground capitalize">
                              {account.role}
                            </p>
                          </div>
                          {isSelected && isLoading ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="h-6 w-6 border-2 border-sky-500 border-t-transparent rounded-full"
                            />
                          ) : isSelected ? (
                            <CheckCircle className="h-6 w-6 text-sky-500" />
                          ) : (
                            <ArrowRight className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {account.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <FadeIn delay={0.5}>
        <p className="text-xs text-muted-foreground text-center mt-8 max-w-md">
          This is a demo application. Select any account above to explore the
          features for that role. No real authentication is required.
        </p>
      </FadeIn>
    </div>
  );
}
