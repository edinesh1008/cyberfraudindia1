import { useMemo } from "react";
import { generateRiskCells } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export default function IndiaHeatmap() {
  const cells = useMemo(() => generateRiskCells(), []);
  
  const severityColor = {
    critical: "bg-threat-critical",
    high: "bg-threat-high",
    medium: "bg-threat-medium",
    low: "bg-threat-low",
  };

  // Simplified grid-based heatmap visualization
  return (
    <div className="glass-panel p-4 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">Risk Heatmap — India</h3>
        <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-threat-critical" /> Critical</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-threat-high" /> High</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-threat-medium" /> Medium</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-threat-low" /> Low</span>
        </div>
      </div>

      <div className="relative w-full aspect-[3/4] bg-secondary/30 rounded-lg overflow-hidden border border-border">
        {/* Grid overlay */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        {/* Risk dots plotted on approximate India coordinates */}
        {cells.map((cell) => {
          // Normalize lat/lng to percentage positions
          // India roughly: lat 8-37, lng 68-97
          const top = ((37 - cell.lat) / 29) * 100;
          const left = ((cell.lng - 68) / 29) * 100;
          
          return (
            <div
              key={cell.id}
              className="absolute group cursor-pointer"
              style={{ top: `${top}%`, left: `${left}%` }}
            >
              <div
                className={cn(
                  "w-3 h-3 rounded-full transition-transform hover:scale-150",
                  severityColor[cell.severity],
                  cell.severity === "critical" && "animate-pulse-glow"
                )}
                style={{ opacity: 0.6 + (cell.riskScore / 100) * 0.4 }}
              />
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                <div className="bg-popover border border-border rounded px-2 py-1.5 text-[11px] whitespace-nowrap shadow-xl">
                  <p className="font-medium text-foreground">{cell.district}, {cell.state}</p>
                  <p className="text-muted-foreground font-mono">Risk: {cell.riskScore} | {cell.topCategory}</p>
                </div>
              </div>
            </div>
          );
        })}
        
        {/* India outline label */}
        <div className="absolute bottom-3 right-3 text-[10px] font-mono text-muted-foreground/50 uppercase">
          Live Risk Map
        </div>
      </div>
    </div>
  );
}
