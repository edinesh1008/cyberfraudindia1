import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  severity?: "critical" | "high" | "medium" | "low" | "safe";
}

export default function StatCard({ label, value, icon: Icon, trend, severity = "safe" }: StatCardProps) {
  const glowMap = {
    critical: "border-threat-critical/30",
    high: "border-threat-high/30",
    medium: "border-threat-medium/30",
    low: "border-threat-low/30",
    safe: "border-primary/20",
  };

  return (
    <div className={cn("glass-panel p-4 space-y-2 animate-slide-up", glowMap[severity])}>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">{label}</span>
        <Icon className="w-4 h-4 text-muted-foreground" />
      </div>
      <p className="stat-value text-foreground">{typeof value === "number" ? value.toLocaleString() : value}</p>
      {trend && (
        <p className="text-xs font-mono text-muted-foreground">{trend}</p>
      )}
    </div>
  );
}
