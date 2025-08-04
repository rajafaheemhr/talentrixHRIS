import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import type { Application } from "@shared/schema";

interface RecentApplicationsProps {
  applications: Application[];
  onViewApplication?: (id: string) => void;
}

export function RecentApplications({ applications, onViewApplication }: RecentApplicationsProps) {
  const getScoreBadgeVariant = (score?: number) => {
    if (!score) return "secondary";
    if (score >= 80) return "default"; // Green
    if (score >= 60) return "secondary"; // Yellow
    return "destructive"; // Red
  };

  const getScoreText = (score?: number, fitLevel?: string) => {
    if (!score || !fitLevel) return "Not Scored";
    return `${fitLevel.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} (${score}%)`;
  };

  return (
    <Card className="lg:col-span-2" data-testid="recent-applications-card">
      <CardHeader className="border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
          <Button variant="ghost" size="sm" data-testid="view-all-applications">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {applications.slice(0, 3).map((application) => (
            <div
              key={application.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              data-testid={`application-${application.id}`}
            >
              <div className="flex items-center space-x-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src="" alt={application.fullName} />
                  <AvatarFallback>{application.fullName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium text-gray-900" data-testid={`applicant-name-${application.id}`}>
                    {application.fullName}
                  </h3>
                  <p className="text-sm text-gray-600" data-testid={`applicant-position-${application.id}`}>
                    {application.jobId || "Position Applied"}
                  </p>
                  <p className="text-xs text-gray-500" data-testid={`applicant-date-${application.id}`}>
                    Applied {new Date(application.createdAt!).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Badge 
                  variant={getScoreBadgeVariant(application.aiScore || undefined)} 
                  data-testid={`ai-score-${application.id}`}
                >
                  {getScoreText(application.aiScore || undefined, application.aiFitLevel || undefined)}
                </Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onViewApplication?.(application.id)}
                  data-testid={`view-application-${application.id}`}
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
          {applications.length === 0 && (
            <div className="text-center py-8 text-gray-500" data-testid="no-applications-message">
              No recent applications found.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
