import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Search, Filter, Plus } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { CandidateTable } from "@/components/candidates/candidate-table";
import { authService } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import type { Application } from "@shared/schema";

export default function Candidates() {
  const user = authService.getUser()!;
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [positionFilter, setPositionFilter] = useState("");
  const [scoreFilter, setScoreFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const { data: applications = [], isLoading } = useQuery<Application[]>({
    queryKey: ["/api/applications"],
  });

  const filteredApplications = applications.filter((application) => {
    const matchesSearch = !searchTerm || 
      application.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPosition = !positionFilter || application.jobId === positionFilter;
    
    const matchesScore = !scoreFilter || 
      (scoreFilter === "best_fit" && (application.aiScore || 0) >= 80) ||
      (scoreFilter === "moderate" && (application.aiScore || 0) >= 60 && (application.aiScore || 0) < 80) ||
      (scoreFilter === "not_fit" && (application.aiScore || 0) < 60);
    
    const matchesStatus = !statusFilter || application.status === statusFilter;

    return matchesSearch && matchesPosition && matchesScore && matchesStatus;
  });

  const handleViewCandidate = (id: string) => {
    console.log("View candidate:", id);
    // Navigate to candidate detail view
  };

  const handleScheduleInterview = async (id: string) => {
    try {
      // Mock scheduling - would integrate with Google Calendar
      const response = await fetch("/api/calendar/schedule", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authService.getToken()}`,
        },
        body: JSON.stringify({
          candidateEmail: "candidate@example.com",
          datetime: new Date(),
          meetingTitle: "Interview Session",
        }),
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "Interview scheduled successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to schedule interview",
        variant: "destructive",
      });
    }
  };

  const handleSendEmail = (id: string) => {
    const application = applications.find(app => app.id === id);
    if (application) {
      window.location.href = `mailto:${application.email}?subject=Regarding your application`;
    }
  };

  const handleSendWhatsApp = async (id: string) => {
    try {
      const application = applications.find(app => app.id === id);
      if (!application) return;

      const response = await fetch("/api/whatsapp/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authService.getToken()}`,
        },
        body: JSON.stringify({
          phone: application.phone,
          message: `Hi ${application.fullName}, thank you for your application. We will get back to you soon!`,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        window.open(data.whatsappUrl, '_blank');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate WhatsApp link",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="candidates-page">
      <Navbar user={user} />
      <div className="pt-16">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Candidates Management</h1>
            <div className="flex space-x-3">
              <Button variant="outline" data-testid="filters-button">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
              <Button data-testid="add-candidate-button">
                <Plus className="w-4 h-4 mr-2" />
                Add Candidate
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <Card data-testid="search-filters-card">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="search">Search Candidates</Label>
                  <div className="relative mt-2">
                    <Input
                      id="search"
                      placeholder="Name, email, or skills..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                      data-testid="search-candidates"
                    />
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="position">Position</Label>
                  <Select value={positionFilter} onValueChange={setPositionFilter}>
                    <SelectTrigger className="mt-2" data-testid="position-filter">
                      <SelectValue placeholder="All Positions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Positions</SelectItem>
                      <SelectItem value="frontend-developer">Frontend Developer</SelectItem>
                      <SelectItem value="backend-developer">Backend Developer</SelectItem>
                      <SelectItem value="ux-designer">UX Designer</SelectItem>
                      <SelectItem value="data-scientist">Data Scientist</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="score">AI Fit Score</Label>
                  <Select value={scoreFilter} onValueChange={setScoreFilter}>
                    <SelectTrigger className="mt-2" data-testid="score-filter">
                      <SelectValue placeholder="All Scores" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Scores</SelectItem>
                      <SelectItem value="best_fit">Best Fit (80%+)</SelectItem>
                      <SelectItem value="moderate">Moderate (60-79%)</SelectItem>
                      <SelectItem value="not_fit">Not Fit (&lt; 60%)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="mt-2" data-testid="status-filter">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Status</SelectItem>
                      <SelectItem value="applied">Applied</SelectItem>
                      <SelectItem value="screening">Screening</SelectItem>
                      <SelectItem value="interview">Interview</SelectItem>
                      <SelectItem value="offer">Offer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Candidates Table */}
          {isLoading ? (
            <div className="text-center py-8" data-testid="loading-candidates">
              Loading candidates...
            </div>
          ) : (
            <CandidateTable
              applications={filteredApplications}
              onViewCandidate={handleViewCandidate}
              onScheduleInterview={handleScheduleInterview}
              onSendEmail={handleSendEmail}
              onSendWhatsApp={handleSendWhatsApp}
            />
          )}
        </div>
      </div>
    </div>
  );
}
