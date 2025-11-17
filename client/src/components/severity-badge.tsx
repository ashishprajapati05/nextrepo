import { Badge } from "@/components/ui/badge";
import { AlertCircle, AlertTriangle, CheckCircle } from "lucide-react";

interface SeverityBadgeProps {
  severity: "low" | "medium" | "high";
}

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const config = {
    low: {
      label: "Low Severity",
      icon: CheckCircle,
      className: "bg-primary/10 text-primary border-primary/20",
    },
    medium: {
      label: "Medium Severity",
      icon: AlertTriangle,
      className: "bg-chart-3/10 text-chart-3 border-chart-3/20",
    },
    high: {
      label: "High Severity",
      icon: AlertCircle,
      className: "bg-destructive/10 text-destructive border-destructive/20",
    },
  };

  const { label, icon: Icon, className } = config[severity];

  return (
    <Badge variant="outline" className={`${className} gap-1`} data-testid={`badge-severity-${severity}`}>
      <Icon className="w-3 h-3" />
      {label}
    </Badge>
  );
}
