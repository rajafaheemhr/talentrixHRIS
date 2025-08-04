import { useQuery } from "@tanstack/react-query";
import { UserPlus, Calendar, Clock, Star } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { StatsCard } from "@/components/dashboard/stats-card";
import { RecentApplications } from "@/components/dashboard/recent-applications";
import { PipelineOverview } from "@/components/dashboard/pipeline-overview";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { authService } from "@/lib/auth";
import type { Application } from "@shared/schema";

export default function Dashboard() {
  const user = authService.getUser()!;

  const { data: stats } = useQuery<{
    newApplications: number;
    interviews: number;
    timeToHire: string;
    bestFit: number;
    pipeline: Record<string, number>;
  }>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: applications = [] } = useQuery<Application[]>({
    queryKey: ["/api/applications"],
  });

  const handleViewApplication = (id: string) => {
    console.log("View application:", id);
    // Navigate to application detail view
  };

  const recentApplications = applications.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50" data-testid="dashboard-page">
      <Navbar user={user} />
      <div className="pt-16">
        <div className="p-6 space-y-6">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6 text-white" data-testid="welcome-section">
            <h1 className="text-2xl font-bold mb-2">Welcome back, {user.fullName}! 👋</h1>
            <p className="opacity-90">Here's what's happening with your recruitment today.</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="New Applications"
              value={stats?.newApplications || 0}
              icon={<UserPlus className="text-primary text-xl" />}
              trend={{ value: "12% vs last month", isPositive: true }}
              iconBgColor="bg-blue-100"
            />
            <StatsCard
              title="Interviews Scheduled"
              value={stats?.interviews || 0}
              icon={<Calendar className="text-green-600 text-xl" />}
              trend={{ value: "8% vs last week", isPositive: true }}
              iconBgColor="bg-green-100"
            />
            <StatsCard
              title="Avg. Time to Hire"
              value={stats?.timeToHire || "N/A"}
              icon={<Clock className="text-orange-600 text-xl" />}
              trend={{ value: "2 days improved", isPositive: true }}
              iconBgColor="bg-orange-100"
            />
            <StatsCard
              title="Best Fit Candidates"
              value={stats?.bestFit || 0}
              icon={<Star className="text-secondary text-xl" />}
              trend={{ value: "AI Score > 85%", isPositive: true }}
              iconBgColor="bg-purple-100"
            />
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <RecentApplications 
              applications={recentApplications}
              onViewApplication={handleViewApplication}
            />
            <PipelineOverview data={stats?.pipeline || {}} />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Application Sources Chart */}
            <Card data-testid="application-sources-chart">
              <CardHeader className="border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Application Sources</h2>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {[
                    { name: "LinkedIn", percentage: 45, color: "bg-primary" },
                    { name: "Indeed", percentage: 30, color: "bg-green-500" },
                    { name: "Company Website", percentage: 15, color: "bg-purple-500" },
                    { name: "Referrals", percentage: 10, color: "bg-orange-500" },
                  ].map((source) => (
                    <div key={source.name} className="flex items-center justify-between" data-testid={`source-${source.name.toLowerCase()}`}>
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 ${source.color} rounded`}></div>
                        <span className="text-sm text-gray-700">{source.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`${source.color} h-2 rounded-full`} 
                            style={{ width: `${source.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">{source.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Interviews */}
            <Card data-testid="upcoming-interviews-card">
              <CardHeader className="border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Upcoming Interviews</h2>
                  <Button variant="ghost" size="sm" data-testid="schedule-interview">
                    <i className="fas fa-calendar-plus mr-1"></i>Schedule
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {recentApplications.map((application, index) => (
                    <div
                      key={application.id}
                      className={`flex items-center justify-between p-3 rounded-lg border-l-4 ${
                        index === 0 ? "bg-blue-50 border-primary" : 
                        index === 1 ? "bg-yellow-50 border-yellow-500" : 
                        "bg-green-50 border-green-500"
                      }`}
                      data-testid={`interview-${application.id}`}
                    >
                      <div>
                        <h3 className="font-medium text-gray-900">{application.fullName}</h3>
                        <p className="text-sm text-gray-600">{application.jobId || "Position"}</p>
                        <p className="text-xs text-gray-500">
                          <i className="fas fa-clock mr-1"></i>
                          {index === 0 ? "Today at 2:00 PM" : 
                           index === 1 ? "Tomorrow at 10:00 AM" : 
                           "Friday at 3:30 PM"}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="icon" data-testid={`join-meet-${application.id}`}>
                          <i className="fas fa-video text-blue-600"></i>
                        </Button>
                        <Button variant="ghost" size="icon" data-testid={`send-whatsapp-${application.id}`}>
                          <i className="fab fa-whatsapp text-green-600"></i>
                        </Button>
                      </div>
                    </div>
                  ))}
                  {recentApplications.length === 0 && (
                    <div className="text-center py-8 text-gray-500" data-testid="no-interviews-message">
                      No upcoming interviews scheduled.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
