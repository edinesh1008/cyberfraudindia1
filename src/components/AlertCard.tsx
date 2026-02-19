import { cn } from "@/lib/utils";
import type { Alert } from "@/lib/mockData";
import { Clock, MapPin } from "lucide-react";

interface AlertCardProps {
  alert: Alert;
}

export default function AlertCard({ alert }: AlertCardProps) {
  const severityClass = {
    critical: "threat-badge-critical",
    high: "threat-badge-high",
    medium: "threat-badge-medium",
    low: "threat-badge-low",
  };

  const statusClass = {
    active: "bg-threat-critical/20 text-threat-critical",
    acknowledged: "bg-threat-medium/20 text-threat-medium",
    resolved: "bg-threat-low/20 text-threat-low",
  };

  const timeAgo = (ts: string) => {
    const diff = Date.now() - new Date(ts).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    return `${Math.floor(mins / 60)}h ago`;
  };

  return (
    <div className={cn(
      "glass-panel p-4 space-y-2 animate-slide-up",
      alert.severity === "critical" && "border-threat-critical/20"
    )}>
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-sm font-medium text-foreground leading-tight flex-1">{alert.title}</h4>
        <span className={cn("px-2 py-0.5 rounded text-[10px] font-mono uppercase flex-shrink-0", severityClass[alert.severity])}>
          {alert.severity}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">{alert.description}</p>
      <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{alert.region}</span>
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{timeAgo(alert.timestamp)}</span>
        <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-mono uppercase", statusClass[alert.status])}>{alert.status}</span>
      </div>
    </div>
  );
}
