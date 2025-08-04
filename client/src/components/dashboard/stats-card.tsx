import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  iconBgColor: string;
}

export function StatsCard({ title, value, icon, trend, iconBgColor }: StatsCardProps) {
  return (
    <Card data-testid={`stats-card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-6">
        <div className="flex items-center">
          <div className={`p-2 ${iconBgColor} rounded-lg`}>
            {icon}
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900" data-testid={`stats-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
              {value}
            </p>
          </div>
        </div>
        {trend && (
          <div className="mt-4">
            <span
              className={`text-sm font-medium flex items-center ${
                trend.isPositive ? "text-green-600" : "text-red-600"
              }`}
              data-testid={`stats-trend-${title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {trend.isPositive ? (
                <TrendingUp className="w-4 h-4 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 mr-1" />
              )}
              {trend.value}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
