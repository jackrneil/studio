'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Home, Users, Image as ImageIcon, AlertCircle, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { label: 'Dashboard', href: '/', icon: Home },
  { label: 'Users', href: '/users', icon: Users },
  { label: 'Posts', href: '/posts', icon: ImageIcon },
  { label: 'Reports', href: '/reports', icon: AlertCircle },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export default function NavMenu() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {menuItems.map((item) => (
        <SidebarMenuItem key={item.label}>
          <Link href={item.href} legacyBehavior passHref>
            <SidebarMenuButton 
              className={cn(
                "justify-start",
                pathname === item.href && "bg-accent text-accent-foreground"
              )}
              isActive={pathname === item.href}
            >
              <item.icon className="h-5 w-5 mr-2" />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
