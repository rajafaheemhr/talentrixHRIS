// Recruitment Module Components

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Eye, Calendar, Mail, MessageCircle } from 'lucide-react';
import type { Application, Job } from './types';

interface ApplicationCardProps {
  application: Application;
  onViewDetails?: (id: string) => void;
  onScheduleInterview?: (id: string) => void;
  onSendEmail?: (id: string) => void;
  onSendWhatsApp?: (id: string) => void;
}

export function ApplicationCard({ 
  application, 
  onViewDetails, 
  onScheduleInterview,
  onSendEmail,
  onSendWhatsApp 
}: ApplicationCardProps) {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'applied': return 'secondary';
      case 'screening': return 'default';
      case 'interview': return 'secondary';
      case 'final': return 'default';
      case 'offer': return 'default';
      case 'rejected': return 'destructive';
      default: return 'secondary';
    }
  };

  const getScoreColor = (score?: number) => {
    if (!score) return 'text-gray-400';
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card className="hover:shadow-md transition-shadow" data-testid={`application-card-${application.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900" data-testid={`candidate-name-${application.id}`}>
              {application.fullName}
            </h3>
            <p className="text-sm text-gray-600" data-testid={`candidate-email-${application.id}`}>
              {application.email}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {application.experienceLevel} • Applied {application.createdAt ? new Date(application.createdAt).toLocaleDateString() : 'N/A'}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {application.aiScore && (
              <div className={`text-sm font-medium ${getScoreColor(application.aiScore)}`}>
                {application.aiScore}%
              </div>
            )}
            <Badge variant={getStatusVariant(application.status)} data-testid={`status-${application.id}`}>
              {application.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </Badge>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {application.skills.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
            {application.skills.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{application.skills.length - 3} more
              </Badge>
            )}
          </div>

          <div className="flex space-x-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onViewDetails?.(application.id)}
              data-testid={`view-details-${application.id}`}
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
        </div>
      </CardContent>
    </Card>
  );
}

interface JobCardProps {
  job: Job;
  onViewDetails?: (id: string) => void;
  onEdit?: (id: string) => void;
}

export function JobCard({ job, onViewDetails, onEdit }: JobCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'inactive': return 'text-yellow-600 bg-yellow-100';
      case 'closed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow" data-testid={`job-card-${job.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900" data-testid={`job-title-${job.id}`}>
              {job.title}
            </h3>
            <p className="text-sm text-gray-600">
              {job.department} • {job.location}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {job.type} • {job.level}
            </p>
          </div>
          <Badge className={getStatusColor(job.status)} data-testid={`job-status-${job.id}`}>
            {job.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {job.skills.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
            {job.skills.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{job.skills.length - 3} more
              </Badge>
            )}
          </div>

          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewDetails?.(job.id)}
              data-testid={`view-job-${job.id}`}
            >
              View
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit?.(job.id)}
              data-testid={`edit-job-${job.id}`}
            >
              Edit
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}