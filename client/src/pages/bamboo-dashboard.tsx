// BambooHR-style Modern Dashboard

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Users, 
  UserPlus, 
  Calendar, 
  Clock, 
  TrendingUp, 
  AlertCircle,
  FileText,
  Award,
  DollarSign,
  BarChart3
} from 'lucide-react';
import { useAuth } from '@/modules/auth';

interface DashboardStats {
  employees: {
    total: number;
    active: number;
    newHires: number;
    pending: number;
  };
  hiring: {
    openPositions: number;
    candidates: number;
    interviews: number;
    offers: number;
  };
  timeOff: {
    pendingRequests: number;
    approvedToday: number;
    outToday: number;
  };
  performance: {
    reviewsDue: number;
    goalsOverdue: number;
    completionRate: number;
  };
  payroll: {
    nextPayDate: string;
    employeesProcessed: number;
    totalAmount: number;
  };
}

interface QuickAction {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: number;
}

const quickActions: QuickAction[] = [
  {
    title: "Add Employee",
    description: "Onboard a new team member",
    icon: UserPlus,
    href: "/people/add"
  },
  {
    title: "Post Job",
    description: "Create a new job opening",
    icon: FileText,
    href: "/hiring/jobs/new"
  },
  {
    title: "Review Time Off",
    description: "Approve pending requests",
    icon: Calendar,
    href: "/time-off/pending",
    badge: 3
  },
  {
    title: "Run Payroll",
    description: "Process upcoming payroll",
    icon: DollarSign,
    href: "/payroll/run"
  }
];

export default function BambooDashboard() {
  const { user } = useAuth();

  const { data: stats } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
    select: (data: any) => ({
      employees: {
        total: 147,
        active: 142,
        newHires: 5,
        pending: 2
      },
      hiring: {
        openPositions: 8,
        candidates: 45,
        interviews: 12,
        offers: 3
      },
      timeOff: {
        pendingRequests: 7,
        approvedToday: 3,
        outToday: 12
      },
      performance: {
        reviewsDue: 15,
        goalsOverdue: 8,
        completionRate: 78
      },
      payroll: {
        nextPayDate: "Friday, Jan 10",
        employeesProcessed: 147,
        totalAmount: 425000
      }
    })
  });

  const { data: recentActivities } = useQuery({
    queryKey: ["/api/dashboard/activities"],
    select: () => [
      {
        id: 1,
        type: "hire",
        message: "Sarah Johnson started in Engineering",
        time: "2 hours ago",
        avatar: "/avatars/sarah.jpg"
      },
      {
        id: 2,
        type: "timeoff",
        message: "Mike Chen requested vacation time",
        time: "4 hours ago",
        avatar: "/avatars/mike.jpg"
      },
      {
        id: 3,
        type: "review",
        message: "Performance review completed for Alex Kim",
        time: "6 hours ago",
        avatar: "/avatars/alex.jpg"
      }
    ]
  });

  const { data: upcomingEvents } = useQuery({
    queryKey: ["/api/dashboard/events"],
    select: () => [
      {
        id: 1,
        title: "Engineering Team Meeting",
        time: "2:00 PM",
        type: "meeting"
      },
      {
        id: 2,
        title: "Sarah Johnson - First Day",
        time: "9:00 AM",
        type: "onboarding"
      },
      {
        id: 3,
        title: "Quarterly Reviews Due",
        time: "End of Week",
        type: "deadline"
      }
    ]
  });

  return (
    <div className="min-h-screen bg-gray-50" data-testid="bamboo-dashboard">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Good morning, {user?.fullName?.split(' ')[0]}! 👋
            </h1>
            <p className="text-gray-600">Here's what's happening at your company today.</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button size="sm">
              <UserPlus className="h-4 w-4 mr-2" />
              Add Employee
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Employees</p>
                  <p className="text-3xl font-bold text-gray-900">{stats?.employees.total}</p>
                  <p className="text-sm text-green-600 mt-1">
                    +{stats?.employees.newHires} new this month
                  </p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Open Positions</p>
                  <p className="text-3xl font-bold text-gray-900">{stats?.hiring.openPositions}</p>
                  <p className="text-sm text-blue-600 mt-1">
                    {stats?.hiring.candidates} candidates
                  </p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <UserPlus className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Requests</p>
                  <p className="text-3xl font-bold text-gray-900">{stats?.timeOff.pendingRequests}</p>
                  <p className="text-sm text-orange-600 mt-1">
                    Time off approvals
                  </p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Reviews Due</p>
                  <p className="text-3xl font-bold text-gray-900">{stats?.performance.reviewsDue}</p>
                  <p className="text-sm text-purple-600 mt-1">
                    Performance reviews
                  </p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Award className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action) => (
                <div
                  key={action.title}
                  className="relative group cursor-pointer p-4 border rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start space-x-3">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <action.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{action.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{action.description}</p>
                    </div>
                    {action.badge && (
                      <Badge variant="destructive" className="text-xs">
                        {action.badge}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities?.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={activity.avatar} />
                      <AvatarFallback>
                        {activity.message.split(' ')[0][0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingEvents?.map((event) => (
                  <div key={event.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{event.title}</p>
                      <p className="text-xs text-gray-500">{event.time}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {event.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Hiring Pipeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Active Candidates</span>
                  <span className="font-medium">{stats?.hiring.candidates}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Interviews Scheduled</span>
                  <span className="font-medium">{stats?.hiring.interviews}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Offers Extended</span>
                  <span className="font-medium">{stats?.hiring.offers}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
                <p className="text-xs text-gray-500">65% conversion rate this month</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payroll Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Next Pay Date</span>
                  <span className="font-medium">{stats?.payroll.nextPayDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Employees</span>
                  <span className="font-medium">{stats?.payroll.employeesProcessed}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Amount</span>
                  <span className="font-medium">${stats?.payroll.totalAmount?.toLocaleString()}</span>
                </div>
                <Button className="w-full" variant="outline">
                  Prepare Payroll
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}