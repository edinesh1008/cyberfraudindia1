import { useMemo } from "react";
import AppLayout from "@/components/AppLayout";
import IndiaHeatmap from "@/components/IndiaHeatmap";
import RiskTable from "@/components/RiskTable";
import { generateRiskCells, generateStateData } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export default function Heatmap() {
  const cells = useMemo(() => generateRiskCells(), []);
  const states = useMemo(() => generateStateData(), []);

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Risk Heatmap</h1>
          <p className="text-sm text-muted-foreground font-mono">Spatio-temporal cyber fraud risk visualization</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <IndiaHeatmap />
          
          <div className="glass-panel p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">State Risk Summary</h3>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
              {states.map((s) => (
                <div key={s.state} className="flex items-center gap-3 p-2 rounded-md hover:bg-secondary/30 transition-colors">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{s.state}</p>
                    <p className="text-xs text-muted-foreground font-mono">{s.complaints} complaints • {s.hotspots} hotspots</p>
                  </div>
                  <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        s.riskScore >= 75 ? "bg-threat-critical" : s.riskScore >= 50 ? "bg-threat-high" : s.riskScore >= 30 ? "bg-threat-medium" : "bg-threat-low"
                      )}
                      style={{ width: `${s.riskScore}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-foreground w-8 text-right">{s.riskScore}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <RiskTable cells={cells} limit={15} />
      </div>
    </AppLayout>
  );
}
