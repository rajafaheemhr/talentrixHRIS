// BambooHR-style Main Navigation Component

import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Users, 
  Calendar, 
  FileText, 
  BarChart3, 
  Settings, 
  Clock, 
  Award, 
  UserPlus, 
  DollarSign,
  Shield,
  Bell,
  Search,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '@/modules/auth';

interface NavigationItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  children?: NavigationItem[];
}

const navigationItems: NavigationItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: BarChart3,
  },
  {
    title: 'People',
    href: '/people',
    icon: Users,
    children: [
      { title: 'Employee Directory', href: '/people/directory', icon: Users },
      { title: 'Organization Chart', href: '/people/org-chart', icon: Users },
      { title: 'Teams', href: '/people/teams', icon: Users },
    ]
  },
  {
    title: 'Hiring',
    href: '/hiring',
    icon: UserPlus,
    badge: 5,
    children: [
      { title: 'Job Openings', href: '/hiring/jobs', icon: FileText },
      { title: 'Candidates', href: '/hiring/candidates', icon: Users },
      { title: 'Applications', href: '/hiring/applications', icon: FileText },
      { title: 'Interview Schedule', href: '/hiring/interviews', icon: Calendar },
    ]
  },
  {
    title: 'Onboarding',
    href: '/onboarding',
    icon: UserPlus,
    badge: 2,
  },
  {
    title: 'Time Off',
    href: '/time-off',
    icon: Calendar,
  },
  {
    title: 'Time Tracking',
    href: '/time-tracking',
    icon: Clock,
  },
  {
    title: 'Performance',
    href: '/performance',
    icon: Award,
    children: [
      { title: 'Reviews', href: '/performance/reviews', icon: Award },
      { title: 'Goals', href: '/performance/goals', icon: Award },
      { title: 'Feedback', href: '/performance/feedback', icon: Award },
    ]
  },
  {
    title: 'Payroll',
    href: '/payroll',
    icon: DollarSign,
    children: [
      { title: 'Payroll Runs', href: '/payroll/runs', icon: DollarSign },
      { title: 'Pay Stubs', href: '/payroll/stubs', icon: FileText },
      { title: 'Tax Forms', href: '/payroll/taxes', icon: FileText },
    ]
  },
  {
    title: 'Benefits',
    href: '/benefits',
    icon: Shield,
  },
  {
    title: 'Reports',
    href: '/reports',
    icon: FileText,
  },
];

export function MainNavigation() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (title: string) => {
    setExpandedItems(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const isActive = (href: string) => {
    return location === href || location.startsWith(href + '/');
  };

  const isExpanded = (title: string) => {
    return expandedItems.includes(title);
  };

  return (
    <div className="flex h-screen bg-white border-r">
      {/* Sidebar */}
      <div className="w-64 flex flex-col">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">TR</span>
            </div>
            <span className="font-semibold text-lg">TalentRix</span>
          </div>
        </div>

        {/* Search */}
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            {navigationItems.map((item) => (
              <li key={item.title}>
                <div>
                  {item.children ? (
                    <button
                      onClick={() => toggleExpanded(item.title)}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors",
                        isActive(item.href)
                          ? "bg-primary text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      )}
                    >
                      <div className="flex items-center space-x-3">
                        <item.icon className="h-5 w-5" />
                        <span>{item.title}</span>
                        {item.badge && (
                          <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <ChevronDown 
                        className={cn(
                          "h-4 w-4 transition-transform",
                          isExpanded(item.title) ? "rotate-180" : ""
                        )} 
                      />
                    </button>
                  ) : (
                    <Link href={item.href}>
                      <div
                        className={cn(
                          "flex items-center space-x-3 px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer",
                          isActive(item.href)
                            ? "bg-primary text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        )}
                      >
                        <item.icon className="h-5 w-5" />
                        <span>{item.title}</span>
                        {item.badge && (
                          <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </Link>
                  )}
                </div>

                {/* Submenu */}
                {item.children && isExpanded(item.title) && (
                  <ul className="mt-1 ml-6 space-y-1">
                    {item.children.map((child) => (
                      <li key={child.title}>
                        <Link href={child.href}>
                          <div
                            className={cn(
                              "flex items-center space-x-3 px-3 py-2 text-sm rounded-md transition-colors cursor-pointer",
                              isActive(child.href)
                                ? "bg-primary text-white"
                                : "text-gray-600 hover:bg-gray-100"
                            )}
                          >
                            <child.icon className="h-4 w-4" />
                            <span>{child.title}</span>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* User Menu */}
        <div className="p-4 border-t">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-start p-2">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.profileImage} />
                    <AvatarFallback>
                      {user?.fullName?.split(' ').map(n => n[0]).join('') || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium">{user?.fullName}</div>
                    <div className="text-xs text-gray-500 capitalize">{user?.role}</div>
                  </div>
                  <ChevronDown className="h-4 w-4" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem>
                <Link href="/profile">
                  <span>Profile Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/notifications">
                  <span>Notifications</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Link href="/help">
                  <span>Help & Support</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout}>
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}