import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Eye, Calendar, Mail, MessageCircle } from "lucide-react";
import { AIScoreBadge } from "./ai-score-badge";
import type { Application } from "@shared/schema";

interface CandidateTableProps {
  applications: Application[];
  onViewCandidate?: (id: string) => void;
  onScheduleInterview?: (id: string) => void;
  onSendEmail?: (id: string) => void;
  onSendWhatsApp?: (id: string) => void;
}

export function CandidateTable({
  applications,
  onViewCandidate,
  onScheduleInterview,
  onSendEmail,
  onSendWhatsApp,
}: CandidateTableProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(applications.map(app => app.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds(prev => [...prev, id]);
    } else {
      setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "applied": return "secondary";
      case "screening": return "default";
      case "interview": return "secondary";
      case "final": return "default";
      case "offer": return "default";
      case "rejected": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200" data-testid="candidate-table">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            All Candidates ({applications.length})
          </h2>
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" data-testid="export-candidates">
              <i className="fas fa-download"></i>
            </Button>
            <Button variant="ghost" size="icon" data-testid="grid-view">
              <i className="fas fa-th-large"></i>
            </Button>
            <Button variant="ghost" size="icon" className="text-primary" data-testid="list-view">
              <i className="fas fa-list"></i>
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedIds.length === applications.length && applications.length > 0}
                  onCheckedChange={handleSelectAll}
                  data-testid="select-all-candidates"
                />
              </TableHead>
              <TableHead>Candidate</TableHead>
              <TableHead>Position Applied</TableHead>
              <TableHead>AI Fit Score</TableHead>
              <TableHead>Experience</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Applied Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applications.map((application) => (
              <TableRow key={application.id} className="hover:bg-gray-50" data-testid={`candidate-row-${application.id}`}>
                <TableCell>
                  <Checkbox
                    checked={selectedIds.includes(application.id)}
                    onCheckedChange={(checked) => handleSelectOne(application.id, checked as boolean)}
                    data-testid={`select-candidate-${application.id}`}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="" alt={application.fullName} />
                      <AvatarFallback>{application.fullName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900" data-testid={`candidate-name-${application.id}`}>
                        {application.fullName}
                      </div>
                      <div className="text-sm text-gray-500" data-testid={`candidate-email-${application.id}`}>
                        {application.email}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm text-gray-900" data-testid={`candidate-position-${application.id}`}>
                    {application.jobId || "N/A"}
                  </div>
                  <div className="text-sm text-gray-500">Engineering</div>
                </TableCell>
                <TableCell>
                  <AIScoreBadge score={application.aiScore || undefined} fitLevel={application.aiFitLevel || undefined} />
                </TableCell>
                <TableCell className="text-sm text-gray-900" data-testid={`candidate-experience-${application.id}`}>
                  {application.experienceLevel}
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(application.status)} data-testid={`candidate-status-${application.id}`}>
                    {application.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-gray-500" data-testid={`candidate-applied-date-${application.id}`}>
                  {application.createdAt ? new Date(application.createdAt).toLocaleDateString() : 'N/A'}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onViewCandidate?.(application.id)}
                      data-testid={`view-candidate-${application.id}`}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onScheduleInterview?.(application.id)}
                      data-testid={`schedule-interview-${application.id}`}
                    >
                      <Calendar className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onSendEmail?.(application.id)}
                      data-testid={`send-email-${application.id}`}
                    >
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onSendWhatsApp?.(application.id)}
                      data-testid={`send-whatsapp-${application.id}`}
                    >
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {applications.length === 0 && (
          <div className="text-center py-8 text-gray-500" data-testid="no-candidates-message">
            No candidates found.
          </div>
        )}
      </div>
    </div>
  );
}
