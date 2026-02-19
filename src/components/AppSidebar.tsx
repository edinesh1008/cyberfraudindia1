import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, Bell, Shield, Users, Map, 
  Activity, FileText, Settings, ChevronLeft, ChevronRight,
  ShieldAlert, LogOut
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Map, label: "Risk Heatmap", path: "/heatmap" },
  { icon: Bell, label: "Alerts", path: "/alerts" },
  { icon: FileText, label: "Incidents", path: "/incidents" },
  { icon: Shield, label: "Citizen Portal", path: "/citizen" },
];

export default function AppSidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-md bg-primary/20 flex items-center justify-center flex-shrink-0">
          <ShieldAlert className="w-5 h-5 text-primary" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-foreground leading-tight">NCRP × I4C</p>
            <p className="text-[10px] text-muted-foreground font-mono">FRAUD PREDICTOR</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors",
                active
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Status + Login Link */}
      {!collapsed && (
        <div className="px-4 py-3 border-t border-sidebar-border space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-threat-low animate-pulse-glow" />
            <span className="text-[11px] text-muted-foreground font-mono">SYSTEM OPERATIONAL</span>
          </div>
          <Link to="/ops-login" className="flex items-center gap-2 text-[11px] text-muted-foreground hover:text-primary transition-colors font-mono">
            <LogOut className="w-3 h-3" /> OPS LOGIN
          </Link>
        </div>
      )}

      {/* Collapse */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  );
}
