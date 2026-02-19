import { AlertTriangle, Shield, TrendingUp, MapPin, Clock, Users } from "lucide-react";

export interface RiskCell {
  id: string;
  state: string;
  district: string;
  lat: number;
  lng: number;
  riskScore: number;
  severity: "critical" | "high" | "medium" | "low";
  shortWindowCount: number;
  baselineCount: number;
  anomalyScore: number;
  topCategory: string;
  trend: "rising" | "stable" | "declining";
}

export interface Alert {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  severity: "critical" | "high" | "medium" | "low";
  status: "active" | "acknowledged" | "resolved";
  region: string;
  riskScore: number;
}

export interface DashboardStats {
  totalComplaints24h: number;
  activeHotspots: number;
  criticalAlerts: number;
  avgRiskScore: number;
  predictedHotspots: number;
  interventionsTriggered: number;
}

const STATES = [
  { name: "Maharashtra", districts: ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik"] },
  { name: "Delhi", districts: ["Central", "North", "South", "East", "West"] },
  { name: "Karnataka", districts: ["Bengaluru Urban", "Mysuru", "Hubli", "Mangaluru"] },
  { name: "Tamil Nadu", districts: ["Chennai", "Coimbatore", "Madurai", "Salem"] },
  { name: "Uttar Pradesh", districts: ["Lucknow", "Noida", "Varanasi", "Agra", "Kanpur"] },
  { name: "Telangana", districts: ["Hyderabad", "Warangal", "Karimnagar"] },
  { name: "West Bengal", districts: ["Kolkata", "Howrah", "Siliguri"] },
  { name: "Gujarat", districts: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"] },
  { name: "Rajasthan", districts: ["Jaipur", "Jodhpur", "Udaipur", "Bharatpur"] },
  { name: "Kerala", districts: ["Thiruvananthapuram", "Kochi", "Kozhikode"] },
];

const CATEGORIES = [
  "UPI Fraud", "OTP Scam", "Phishing", "Investment Fraud",
  "Job Scam", "Loan Fraud", "KYC Fraud", "Sextortion",
  "Tech Support Scam", "Crypto Scam"
];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getSeverity(score: number): "critical" | "high" | "medium" | "low" {
  if (score >= 85) return "critical";
  if (score >= 65) return "high";
  if (score >= 40) return "medium";
  return "low";
}

export function generateRiskCells(): RiskCell[] {
  const cells: RiskCell[] = [];
  STATES.forEach((state) => {
    state.districts.forEach((district) => {
      const riskScore = rand(10, 98);
      const baselineCount = rand(20, 200);
      const shortWindowCount = Math.round(baselineCount * (0.5 + Math.random() * 2));
      const anomalyScore = parseFloat((shortWindowCount / Math.max(baselineCount, 1)).toFixed(2));
      cells.push({
        id: `${state.name}-${district}`.replace(/\s/g, "-").toLowerCase(),
        state: state.name,
        district,
        lat: 8 + Math.random() * 25,
        lng: 68 + Math.random() * 29,
        riskScore,
        severity: getSeverity(riskScore),
        shortWindowCount,
        baselineCount,
        anomalyScore,
        topCategory: CATEGORIES[rand(0, CATEGORIES.length - 1)],
        trend: ["rising", "stable", "declining"][rand(0, 2)] as RiskCell["trend"],
      });
    });
  });
  return cells.sort((a, b) => b.riskScore - a.riskScore);
}

export function generateAlerts(): Alert[] {
  const cells = generateRiskCells().filter((c) => c.riskScore > 60);
  const now = Date.now();
  return cells.slice(0, 15).map((cell, i) => ({
    id: `ALT-${String(1000 + i)}`,
    timestamp: new Date(now - rand(0, 86400000)).toISOString(),
    title: `${cell.severity === "critical" ? "🔴" : "🟠"} Anomaly detected: ${cell.topCategory}`,
    description: `Risk score surged to ${cell.riskScore} in ${cell.district}, ${cell.state}. Short window count: ${cell.shortWindowCount} vs baseline: ${cell.baselineCount}.`,
    severity: cell.severity,
    status: (["active", "acknowledged", "resolved"] as const)[rand(0, 2)],
    region: `${cell.district}, ${cell.state}`,
    riskScore: cell.riskScore,
  }));
}

export function generateStats(): DashboardStats {
  return {
    totalComplaints24h: rand(7200, 8800),
    activeHotspots: rand(12, 28),
    criticalAlerts: rand(3, 9),
    avgRiskScore: rand(42, 68),
    predictedHotspots: rand(5, 15),
    interventionsTriggered: rand(8, 22),
  };
}

export function generateTimeSeriesData() {
  const data = [];
  for (let i = 23; i >= 0; i--) {
    const hour = new Date();
    hour.setHours(hour.getHours() - i);
    data.push({
      time: hour.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      complaints: rand(200, 500),
      predicted: rand(180, 480),
      anomalies: rand(5, 40),
    });
  }
  return data;
}

export function generateCategoryData() {
  return CATEGORIES.map((cat) => ({
    name: cat,
    count: rand(100, 1200),
    trend: rand(-20, 30),
  })).sort((a, b) => b.count - a.count);
}

export function generateStateData() {
  return STATES.map((s) => ({
    state: s.name,
    riskScore: rand(25, 90),
    complaints: rand(300, 2000),
    hotspots: rand(0, 8),
  })).sort((a, b) => b.riskScore - a.riskScore);
}

// ─── Stations / Jurisdiction Routing ───

export interface Station {
  id: string;
  name: string;
  district: string;
  state: string;
  type: "cyber-cell" | "police-station";
  phone: string;
  email: string;
  address: string;
  lat: number;
  lng: number;
}

const STATION_NAMES = [
  "Cyber Crime PS", "Central Cyber Cell", "District Cyber Unit",
  "Economic Offences Wing", "IT Cell", "Special Cyber Branch",
];

export function generateStations(): Station[] {
  const stations: Station[] = [];
  STATES.forEach((state) => {
    state.districts.forEach((district, i) => {
      stations.push({
        id: `STN-${state.name}-${district}`.replace(/\s/g, "-").toLowerCase(),
        name: `${district} ${STATION_NAMES[i % STATION_NAMES.length]}`,
        district,
        state: state.name,
        type: i % 3 === 0 ? "cyber-cell" : "police-station",
        phone: `+91-${rand(7000, 9999)}-${rand(100000, 999999)}`,
        email: `cyber.${district.toLowerCase().replace(/\s/g, "")}@police.gov.in`,
        address: `${rand(1, 500)}, Main Road, ${district}, ${state.name}`,
        lat: 8 + Math.random() * 25,
        lng: 68 + Math.random() * 29,
      });
    });
  });
  return stations;
}

// ─── IFSC Directory (mock) ───

export interface IFSCEntry {
  ifsc: string;
  bank: string;
  branch: string;
  district: string;
  state: string;
}

const BANKS = ["SBI", "HDFC", "ICICI", "PNB", "Axis Bank", "BOB", "Canara Bank", "Union Bank"];

export function generateIFSCDirectory(): IFSCEntry[] {
  const entries: IFSCEntry[] = [];
  STATES.forEach((state) => {
    state.districts.forEach((district) => {
      const bank = BANKS[rand(0, BANKS.length - 1)];
      entries.push({
        ifsc: `${bank.replace(/\s/g, "").substring(0, 4).toUpperCase()}0${rand(100000, 999999)}`,
        bank,
        branch: `${district} Main Branch`,
        district,
        state: state.name,
      });
    });
  });
  return entries;
}

// ─── Citizens & Incidents ───

export interface Citizen {
  id: string;
  name: string;
  email: string;
  phone: string;
  district: string;
  state: string;
  registeredAt: string;
}

export interface Incident {
  id: string;
  citizenId: string;
  citizenName: string;
  category: string;
  description: string;
  amountLost: number;
  status: "submitted" | "under-review" | "investigating" | "resolved" | "closed";
  priority: "critical" | "high" | "medium" | "low";
  submittedAt: string;
  district: string;
  state: string;
  assignedStation: string;
  suspectInfo: string;
  maskedAccount: string;
}

export interface Evidence {
  id: string;
  incidentId: string;
  type: "screenshot" | "transaction-record" | "chat-log" | "call-recording" | "document";
  fileName: string;
  uploadedAt: string;
  notes: string;
}

const FIRST_NAMES = ["Aarav", "Priya", "Rohit", "Sneha", "Vikram", "Ananya", "Arjun", "Meera", "Karan", "Divya"];
const LAST_NAMES = ["Sharma", "Patel", "Singh", "Gupta", "Kumar", "Reddy", "Nair", "Joshi", "Verma", "Das"];
const SUSPECT_TYPES = [
  "Unknown caller", "Fake customer care", "Online seller", "Investment advisor",
  "Loan agent", "KYC officer impersonator", "Job recruiter",
];
const INCIDENT_STATUSES: Incident["status"][] = ["submitted", "under-review", "investigating", "resolved", "closed"];

function maskAccount(acc: string): string {
  return "XXXX-XXXX-" + acc.slice(-4);
}

export function generateCitizens(count = 20): Citizen[] {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const state = STATES[rand(0, STATES.length - 1)];
    const district = state.districts[rand(0, state.districts.length - 1)];
    const first = FIRST_NAMES[rand(0, FIRST_NAMES.length - 1)];
    const last = LAST_NAMES[rand(0, LAST_NAMES.length - 1)];
    return {
      id: `CIT-${String(1000 + i).padStart(4, "0")}`,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${rand(1, 99)}@email.com`,
      phone: `+91-${rand(70000, 99999)}-${rand(10000, 99999)}`,
      district,
      state: state.name,
      registeredAt: new Date(now - rand(0, 30 * 86400000)).toISOString(),
    };
  });
}

export function generateIncidents(count = 30): Incident[] {
  const citizens = generateCitizens(20);
  const stations = generateStations();
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const citizen = citizens[rand(0, citizens.length - 1)];
    const category = CATEGORIES[rand(0, CATEGORIES.length - 1)];
    const station = stations.find(s => s.district === citizen.district && s.state === citizen.state) || stations[0];
    const amountLost = rand(500, 500000);
    const riskScore = rand(10, 98);
    return {
      id: `INC-${String(2000 + i).padStart(6, "0")}`,
      citizenId: citizen.id,
      citizenName: citizen.name,
      category,
      description: `Victim reported ${category.toLowerCase()} incident. ${SUSPECT_TYPES[rand(0, SUSPECT_TYPES.length - 1)]} contacted victim via ${["phone", "WhatsApp", "SMS", "email"][rand(0, 3)]}.`,
      amountLost,
      status: INCIDENT_STATUSES[rand(0, INCIDENT_STATUSES.length - 1)],
      priority: getSeverity(riskScore),
      submittedAt: new Date(now - rand(0, 7 * 86400000)).toISOString(),
      district: citizen.district,
      state: citizen.state,
      assignedStation: station.name,
      suspectInfo: SUSPECT_TYPES[rand(0, SUSPECT_TYPES.length - 1)],
      maskedAccount: maskAccount(String(rand(1000000000000000, 9999999999999999))),
    };
  }).sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
}

export function generateEvidence(incidentId: string, count = 3): Evidence[] {
  const types: Evidence["type"][] = ["screenshot", "transaction-record", "chat-log", "call-recording", "document"];
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => ({
    id: `EV-${incidentId}-${i}`,
    incidentId,
    type: types[rand(0, types.length - 1)],
    fileName: `evidence_${incidentId}_${i + 1}.${["png", "pdf", "txt", "mp3", "docx"][rand(0, 4)]}`,
    uploadedAt: new Date(now - rand(0, 3 * 86400000)).toISOString(),
    notes: ["Transaction screenshot", "Bank statement showing debit", "Chat with suspect", "Call recording", "FIR copy"][rand(0, 4)],
  }));
}
