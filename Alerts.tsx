import { useMemo } from "react";
import AppLayout from "@/components/AppLayout";
import AlertCard from "@/components/AlertCard";
import { generateAlerts } from "@/lib/mockData";
import { Bell, Filter } from "lucide-react";

export default function Alerts() {
  const alerts = useMemo(() => generateAlerts(), []);

  const active = alerts.filter((a) => a.status === "active");
  const acknowledged = alerts.filter((a) => a.status === "acknowledged");
  const resolved = alerts.filter((a) => a.status === "resolved");

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Alert Management</h1>
            <p className="text-sm text-muted-foreground font-mono">{alerts.length} alerts in the last 24 hours</p>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
            <span className="flex items-center gap-1 px-2 py-1 rounded bg-destructive/10 text-destructive">{active.length} Active</span>
            <span className="flex items-center gap-1 px-2 py-1 rounded threat-badge-medium">{acknowledged.length} Ack</span>
            <span className="flex items-center gap-1 px-2 py-1 rounded threat-badge-low">{resolved.length} Resolved</span>
          </div>
        </div>

        {active.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-destructive uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" /> Active Alerts
            </h2>
            {active.map((a) => <AlertCard key={a.id} alert={a} />)}
          </div>
        )}

        {acknowledged.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-threat-medium uppercase tracking-wider">Acknowledged</h2>
            {acknowledged.map((a) => <AlertCard key={a.id} alert={a} />)}
          </div>
        )}

        {resolved.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-threat-low uppercase tracking-wider">Resolved</h2>
            {resolved.map((a) => <AlertCard key={a.id} alert={a} />)}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
