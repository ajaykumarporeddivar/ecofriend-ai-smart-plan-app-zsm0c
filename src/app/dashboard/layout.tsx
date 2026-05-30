'use client';

import { AppSidebar } from '@/components/layout';
import { Bug, Leaf, Sprout, Settings } from 'lucide-react';

const navItems = [
  { icon: <Bug size={16} />, label: 'Disease Detection', href: '/dashboard/disease-detection' },
  { icon: <Leaf size={16} />, label: 'Plant Recommendation', href: '/dashboard/plant-recommendation' },
  { icon: <Sprout size={16} />, label: 'My Plants', href: '/dashboard/my-plants' },
  { icon: <Settings size={16} />, label: 'Settings', href: '/dashboard/settings' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      <AppSidebar items={navItems} projectName="EcoFriend AI Assistant" />
      <div className="flex-1 ml-64 flex flex-col min-h-full">
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}