import { Badge } from "@/components/ui/badge";

interface AIScoreBadgeProps {
  score?: number;
  fitLevel?: string;
  className?: string;
}

export function AIScoreBadge({ score, fitLevel, className }: AIScoreBadgeProps) {
  if (!score || !fitLevel) {
    return (
      <Badge variant="secondary" className={className} data-testid="ai-score-not-available">
        Not Scored
      </Badge>
    );
  }

  const getVariant = () => {
    if (score >= 80) return "default"; // Green
    if (score >= 60) return "secondary"; // Yellow  
    return "destructive"; // Red
  };

  const getText = () => {
    const levelText = fitLevel.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
    return `${levelText} (${score}%)`;
  };

  return (
    <Badge 
      variant={getVariant()} 
      className={className}
      data-testid={`ai-score-${fitLevel}-${score}`}
    >
      {getText()}
    </Badge>
  );
}
