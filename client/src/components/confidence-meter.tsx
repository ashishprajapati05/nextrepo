import { Progress } from "@/components/ui/progress";

interface ConfidenceMeterProps {
  confidence: number;
  label?: string;
}

export function ConfidenceMeter({ confidence, label = "Confidence" }: ConfidenceMeterProps) {
  const getConfidenceColor = (value: number) => {
    if (value >= 80) return "text-primary";
    if (value >= 60) return "text-chart-3";
    return "text-chart-5";
  };

  const getProgressColor = (value: number) => {
    if (value >= 80) return "bg-primary";
    if (value >= 60) return "bg-chart-3";
    return "bg-chart-5";
  };

  return (
    <div className="space-y-2" data-testid="confidence-meter">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <span className={`text-2xl font-bold ${getConfidenceColor(confidence)}`} data-testid="text-confidence">
          {confidence}%
        </span>
      </div>
      <div className="relative">
        <Progress value={confidence} className="h-3" />
        <div
          className={`absolute inset-0 ${getProgressColor(confidence)} rounded-full transition-all`}
          style={{ width: `${confidence}%` }}
        />
      </div>
    </div>
  );
}
