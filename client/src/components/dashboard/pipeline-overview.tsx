import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface PipelineData {
  applied: number;
  screening: number;
  interview: number;
  final: number;
  offer: number;
}

interface PipelineOverviewProps {
  data: PipelineData;
}

export function PipelineOverview({ data }: PipelineOverviewProps) {
  const stages = [
    { name: "Applied", count: data.applied, color: "bg-blue-500" },
    { name: "Screening", count: data.screening, color: "bg-yellow-500" },
    { name: "Interview", count: data.interview, color: "bg-orange-500" },
    { name: "Final Round", count: data.final, color: "bg-purple-500" },
    { name: "Offer", count: data.offer, color: "bg-green-500" },
  ];

  return (
    <Card data-testid="pipeline-overview-card">
      <CardHeader className="border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Pipeline Overview</h2>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        {stages.map((stage, index) => (
          <div 
            key={stage.name} 
            className="flex items-center justify-between"
            data-testid={`pipeline-stage-${stage.name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 ${stage.color} rounded-full`}></div>
              <span className="text-sm font-medium text-gray-700">{stage.name}</span>
            </div>
            <span 
              className="text-sm font-bold text-gray-900"
              data-testid={`pipeline-count-${stage.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {stage.count}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
