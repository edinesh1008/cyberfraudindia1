import { cn } from "@/lib/utils";
import type { RiskCell } from "@/lib/mockData";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface RiskTableProps {
  cells: RiskCell[];
  limit?: number;
}

export default function RiskTable({ cells, limit = 10 }: RiskTableProps) {
  const severityClass = {
    critical: "threat-badge-critical",
    high: "threat-badge-high",
    medium: "threat-badge-medium",
    low: "threat-badge-low",
  };

  const TrendIcon = {
    rising: TrendingUp,
    stable: Minus,
    declining: TrendingDown,
  };

  return (
    <div className="glass-panel overflow-hidden">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Top Risk Zones</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground text-xs uppercase tracking-wider">
              <th className="text-left px-4 py-2 font-medium">Region</th>
              <th className="text-left px-4 py-2 font-medium">Category</th>
              <th className="text-center px-4 py-2 font-medium">Risk</th>
              <th className="text-center px-4 py-2 font-medium">Anomaly</th>
              <th className="text-center px-4 py-2 font-medium">Trend</th>
              <th className="text-center px-4 py-2 font-medium">Severity</th>
            </tr>
          </thead>
          <tbody>
            {cells.slice(0, limit).map((cell) => {
              const Icon = TrendIcon[cell.trend];
              return (
                <tr key={cell.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-2.5">
                    <p className="font-medium text-foreground">{cell.district}</p>
                    <p className="text-xs text-muted-foreground">{cell.state}</p>
                  </td>
                  <td className="px-4 py-2.5 text-muted-foreground font-mono text-xs">{cell.topCategory}</td>
                  <td className="px-4 py-2.5 text-center font-mono font-bold text-foreground">{cell.riskScore}</td>
                  <td className="px-4 py-2.5 text-center font-mono text-xs text-muted-foreground">{cell.anomalyScore}x</td>
                  <td className="px-4 py-2.5 text-center">
                    <Icon className={cn("w-4 h-4 mx-auto", cell.trend === "rising" ? "text-threat-critical" : cell.trend === "declining" ? "text-threat-low" : "text-muted-foreground")} />
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={cn("px-2 py-0.5 rounded text-[10px] font-mono uppercase", severityClass[cell.severity])}>
                      {cell.severity}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
