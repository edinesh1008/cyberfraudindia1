import { useMemo, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { generateIncidents, type Incident } from "@/lib/mockData";
import { FileText, Search, Eye, Clock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const STATUS_COLORS: Record<Incident["status"], string> = {
  "submitted": "bg-primary/20 text-primary",
  "under-review": "bg-threat-medium/20 text-threat-medium",
  "investigating": "bg-threat-high/20 text-threat-high",
  "resolved": "bg-threat-low/20 text-threat-low",
  "closed": "bg-muted text-muted-foreground",
};

const PRIORITY_COLORS: Record<string, string> = {
  critical: "text-destructive",
  high: "text-threat-high",
  medium: "text-threat-medium",
  low: "text-threat-low",
};

export default function Incidents() {
  const incidents = useMemo(() => generateIncidents(30), []);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Incident | null>(null);

  const filtered = incidents.filter(inc => {
    const matchSearch = !search || inc.id.toLowerCase().includes(search.toLowerCase()) ||
      inc.citizenName.toLowerCase().includes(search.toLowerCase()) ||
      inc.category.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || inc.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Incident Management</h1>
            <p className="text-sm text-muted-foreground font-mono">{incidents.length} incidents reported</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by ID, name, category..." className="pl-9" />
          </div>
          {["all", "submitted", "under-review", "investigating", "resolved", "closed"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={cn("px-3 py-1.5 rounded-md text-xs font-mono transition-colors",
                statusFilter === s ? "bg-primary/10 text-primary border border-primary/30" : "bg-secondary text-muted-foreground hover:text-foreground"
              )}
            >
              {s === "all" ? "All" : s.replace("-", " ").toUpperCase()}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground font-mono uppercase">
                  <th className="px-4 py-3 text-left">ID</th>
                  <th className="px-4 py-3 text-left">Citizen</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-left">Priority</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Amount</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((inc) => (
                  <tr key={inc.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-primary text-xs">{inc.id}</td>
                    <td className="px-4 py-3 text-foreground">{inc.citizenName}</td>
                    <td className="px-4 py-3 text-muted-foreground">{inc.category}</td>
                    <td className="px-4 py-3">
                      <span className={cn("font-mono text-xs font-bold", PRIORITY_COLORS[inc.priority])}>{inc.priority.toUpperCase()}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn("px-2 py-0.5 rounded text-[10px] font-mono", STATUS_COLORS[inc.status])}>
                        {inc.status.replace("-", " ").toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-foreground">₹{inc.amountLost.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(inc.submittedAt).toLocaleDateString("en-IN")}</td>
                    <td className="px-4 py-3">
                      <Button variant="ghost" size="sm" onClick={() => setSelected(inc)} className="gap-1 text-xs">
                        <Eye className="w-3 h-3" /> View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-mono">{selected?.id} — {selected?.category}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">Citizen</p>
                  <p className="text-foreground">{selected.citizenName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Account</p>
                  <p className="font-mono text-foreground">{selected.maskedAccount}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Amount Lost</p>
                  <p className="font-mono font-bold text-foreground">₹{selected.amountLost.toLocaleString("en-IN")}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Priority</p>
                  <p className={cn("font-bold", PRIORITY_COLORS[selected.priority])}>{selected.priority.toUpperCase()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Station</p>
                  <p className="text-foreground">{selected.assignedStation}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Suspect</p>
                  <p className="text-foreground">{selected.suspectInfo}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Description</p>
                <p className="text-foreground">{selected.description}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Location</p>
                <p className="text-foreground">{selected.district}, {selected.state}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}