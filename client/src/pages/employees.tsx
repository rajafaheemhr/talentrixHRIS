import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, FileText, TrendingUp } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { LeaveApplicationForm } from "@/components/employees/leave-application-form";
import { authService } from "@/lib/auth";
import type { LeaveApplication, Announcement } from "@shared/schema";

export default function Employees() {
  const user = authService.getUser()!;

  const { data: leaveApplications = [] } = useQuery<LeaveApplication[]>({
    queryKey: ["/api/leave-applications"],
  });

  const { data: announcements = [] } = useQuery<Announcement[]>({
    queryKey: ["/api/announcements"],
  });

  const recentLeaveApplications = leaveApplications.slice(0, 2);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "approved": return "default";
      case "pending": return "secondary";
      case "rejected": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="employees-page">
      <Navbar user={user} />
      <div className="pt-16">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Employee Portal</h1>
            <div className="flex items-center space-x-3">
              <img 
                src={user.profileImage || ""} 
                alt={user.fullName}
                className="w-10 h-10 rounded-full"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                {user.fullName.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">{user.fullName}</div>
                <div className="text-xs text-gray-500">
                  {user.role === "employee" ? "Employee" : user.role}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Button
              variant="outline"
              className="h-auto p-6 justify-start text-left bg-white hover:shadow-md transition-shadow"
              data-testid="apply-leave-action"
            >
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Calendar className="text-primary text-xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">Apply for Leave</h3>
                  <p className="text-xs text-gray-500">Request time off</p>
                </div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto p-6 justify-start text-left bg-white hover:shadow-md transition-shadow"
              data-testid="update-profile-action"
            >
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <User className="text-green-600 text-xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">Update Profile</h3>
                  <p className="text-xs text-gray-500">Edit your information</p>
                </div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto p-6 justify-start text-left bg-white hover:shadow-md transition-shadow"
              data-testid="documents-action"
            >
              <div className="flex items-center">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <FileText className="text-secondary text-xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">Documents</h3>
                  <p className="text-xs text-gray-500">Access your files</p>
                </div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto p-6 justify-start text-left bg-white hover:shadow-md transition-shadow"
              data-testid="performance-action"
            >
              <div className="flex items-center">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <TrendingUp className="text-orange-600 text-xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">Performance</h3>
                  <p className="text-xs text-gray-500">View your metrics</p>
                </div>
              </div>
            </Button>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <LeaveApplicationForm />

            {/* Leave Balance & Recent Applications */}
            <div className="space-y-6">
              {/* Leave Balance */}
              <Card data-testid="leave-balance-card">
                <CardHeader className="border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900">Leave Balance</h2>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-700">Vacation Days</p>
                      <p className="text-xs text-gray-500">Remaining this year</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900" data-testid="vacation-balance">18 days</p>
                      <p className="text-xs text-gray-500">of 25</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-700">Sick Leave</p>
                      <p className="text-xs text-gray-500">Available</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900" data-testid="sick-balance">8 days</p>
                      <p className="text-xs text-gray-500">of 10</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-700">Personal Days</p>
                      <p className="text-xs text-gray-500">Remaining</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900" data-testid="personal-balance">3 days</p>
                      <p className="text-xs text-gray-500">of 5</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Applications */}
              <Card data-testid="recent-leave-applications-card">
                <CardHeader className="border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {recentLeaveApplications.map((leave) => (
                    <div
                      key={leave.id}
                      className={`flex items-center justify-between p-3 rounded-lg border-l-4 ${
                        leave.status === "approved" ? "bg-green-50 border-green-500" :
                        leave.status === "pending" ? "bg-yellow-50 border-yellow-500" :
                        "bg-red-50 border-red-500"
                      }`}
                      data-testid={`leave-application-${leave.id}`}
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {leave.type.charAt(0).toUpperCase() + leave.type.slice(1)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge variant={getStatusVariant(leave.status)}>
                        {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                      </Badge>
                    </div>
                  ))}
                  {recentLeaveApplications.length === 0 && (
                    <div className="text-center py-4 text-gray-500" data-testid="no-leave-applications">
                      No recent leave applications.
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Announcements */}
          <Card data-testid="announcements-card">
            <CardHeader className="border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Company Announcements</h2>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {announcements.slice(0, 2).map((announcement) => (
                  <div
                    key={announcement.id}
                    className="p-4 bg-blue-50 rounded-lg border-l-4 border-primary"
                    data-testid={`announcement-${announcement.id}`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{announcement.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{announcement.content}</p>
                        <p className="text-xs text-gray-500 mt-2">
                          Posted {new Date(announcement.createdAt!).toLocaleDateString()}
                        </p>
                      </div>
                      <i className="fas fa-bullhorn text-primary"></i>
                    </div>
                  </div>
                ))}
                {announcements.length === 0 && (
                  <div className="text-center py-8 text-gray-500" data-testid="no-announcements">
                    No announcements available.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
