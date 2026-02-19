import { useMemo } from "react";
import AppLayout from "@/components/AppLayout";
import StatCard from "@/components/StatCard";
import RiskTable from "@/components/RiskTable";
import IndiaHeatmap from "@/components/IndiaHeatmap";
import AlertCard from "@/components/AlertCard";
import {
  generateStats, generateRiskCells, generateAlerts,
  generateTimeSeriesData, generateCategoryData,
} from "@/lib/mockData";
import { AlertTriangle, Shield, TrendingUp, MapPin, Activity, Bell } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from "recharts";

export default function Dashboard() {
  const stats = useMemo(() => generateStats(), []);
  const cells = useMemo(() => generateRiskCells(), []);
  const alerts = useMemo(() => generateAlerts(), []);
  const timeSeries = useMemo(() => generateTimeSeriesData(), []);
  const categories = useMemo(() => generateCategoryData(), []);

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Operations Dashboard</h1>
            <p className="text-sm text-muted-foreground font-mono">
              Proactive Cyber Fraud Hotspot Predictor • Last updated: {new Date().toLocaleTimeString("en-IN")}
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-destructive/10 border border-destructive/20">
            <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
            <span className="text-xs font-mono text-destructive">{stats.criticalAlerts} CRITICAL ALERTS</span>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <StatCard label="Complaints / 24h" value={stats.totalComplaints24h} icon={Activity} severity="safe" trend="↑ 12% vs avg" />
          <StatCard label="Active Hotspots" value={stats.activeHotspots} icon={MapPin} severity="high" />
          <StatCard label="Critical Alerts" value={stats.criticalAlerts} icon={AlertTriangle} severity="critical" />
          <StatCard label="Avg Risk Score" value={stats.avgRiskScore} icon={TrendingUp} severity="medium" />
          <StatCard label="Predicted Hotspots" value={stats.predictedHotspots} icon={Shield} severity="safe" trend="Next 6h forecast" />
          <StatCard label="Interventions" value={stats.interventionsTriggered} icon={Bell} severity="low" />
        </div>

        {/* Charts + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Time series */}
          <div className="lg:col-span-2 glass-panel p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">24h Complaint Trend</h3>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={timeSeries}>
                <defs>
                  <linearGradient id="colorComplaints" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(187, 80%, 48%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(187, 80%, 48%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorAnomalies" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(0, 72%, 51%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(0, 72%, 51%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 16%)" />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: "hsl(215, 20%, 55%)" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(215, 20%, 55%)" }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: "hsl(222, 47%, 9%)", border: "1px solid hsl(222, 30%, 16%)", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "hsl(210, 40%, 93%)" }}
                />
                <Area type="monotone" dataKey="complaints" stroke="hsl(187, 80%, 48%)" fill="url(#colorComplaints)" strokeWidth={2} />
                <Area type="monotone" dataKey="anomalies" stroke="hsl(0, 72%, 51%)" fill="url(#colorAnomalies)" strokeWidth={1.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Map */}
          <IndiaHeatmap />
        </div>

        {/* Category bar + alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-1 glass-panel p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Top Fraud Categories</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categories.slice(0, 6)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 16%)" />
                <XAxis type="number" tick={{ fontSize: 10, fill: "hsl(215, 20%, 55%)" }} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: "hsl(215, 20%, 55%)" }} tickLine={false} axisLine={false} width={100} />
                <Tooltip
                  contentStyle={{ background: "hsl(222, 47%, 9%)", border: "1px solid hsl(222, 30%, 16%)", borderRadius: 8, fontSize: 12 }}
                />
                <Bar dataKey="count" fill="hsl(187, 80%, 48%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="lg:col-span-1">
            <RiskTable cells={cells} limit={6} />
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Recent Alerts</h3>
            {alerts.slice(0, 4).map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
