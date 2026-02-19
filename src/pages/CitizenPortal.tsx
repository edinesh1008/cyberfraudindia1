import { Shield, AlertTriangle, Phone, Mail, ExternalLink, ChevronRight, FileText, Search, Clock, Send, Upload, CheckCircle, XCircle, Eye, EyeOff } from "lucide-react";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { generateIncidents, generateStations, type Incident } from "@/lib/mockData";

const safetyTips = [
  { title: "Never share OTP", desc: "No bank, government agency, or company will ever ask for your OTP. If someone asks, it's a scam.", icon: "🔐" },
  { title: "Verify UPI requests", desc: "Always verify the sender before accepting UPI collect requests. Scammers impersonate known contacts.", icon: "📱" },
  { title: "Beware of job offers", desc: "Legitimate companies never ask for upfront payments for jobs. Research the company before engaging.", icon: "💼" },
  { title: "No remote access apps", desc: "Never install AnyDesk, TeamViewer, or similar apps at a stranger's request. They can steal your money.", icon: "🖥️" },
  { title: "Check URLs carefully", desc: "Phishing sites mimic bank/government portals. Always type the URL directly — don't click links from SMS/email.", icon: "🌐" },
  { title: "Investment scams", desc: "Promises of guaranteed returns are always fraud. There are no risk-free investments with 50-100% returns.", icon: "📈" },
];

const wizardQuestions = [
  { q: "Did someone ask you to share your OTP or password?", risk: "high", advice: "STOP immediately. No legitimate entity asks for OTP/password. Block the number and report." },
  { q: "Were you asked to install a screen-sharing app (AnyDesk, TeamViewer)?", risk: "critical", advice: "UNINSTALL the app immediately. Change all banking passwords. Call your bank's helpline." },
  { q: "Did you receive a too-good-to-be-true investment opportunity?", risk: "high", advice: "This is likely an investment scam. Do not send any money. Report on cybercrime.gov.in." },
  { q: "Were you contacted about a job requiring an upfront payment?", risk: "medium", advice: "Legitimate jobs never require payment. Do not pay anything. Report the listing." },
];

const CATEGORIES = [
  "UPI Fraud", "OTP Scam", "Phishing", "Investment Fraud",
  "Job Scam", "Loan Fraud", "KYC Fraud", "Sextortion",
  "Tech Support Scam", "Crypto Scam"
];

const STATUS_LABELS: Record<Incident["status"], { label: string; color: string }> = {
  "submitted": { label: "Submitted", color: "bg-primary/20 text-primary" },
  "under-review": { label: "Under Review", color: "bg-threat-medium/20 text-threat-medium" },
  "investigating": { label: "Investigating", color: "bg-threat-high/20 text-threat-high" },
  "resolved": { label: "Resolved", color: "bg-threat-low/20 text-threat-low" },
  "closed": { label: "Closed", color: "bg-muted text-muted-foreground" },
};

export default function CitizenPortal() {
  const [wizardStep, setWizardStep] = useState(-1);
  const [result, setResult] = useState<typeof wizardQuestions[0] | null>(null);
  const [activeTab, setActiveTab] = useState("awareness");

  // Incident reporting state
  const [reportForm, setReportForm] = useState({
    name: "", phone: "", email: "", category: "", description: "", amountLost: "", suspectInfo: "",
  });
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [assignedStation, setAssignedStation] = useState<ReturnType<typeof generateStations>[0] | null>(null);
  const [submittedIncidentId, setSubmittedIncidentId] = useState("");

  // Incident tracking state
  const [trackingId, setTrackingId] = useState("");
  const [trackedIncident, setTrackedIncident] = useState<Incident | null>(null);
  const [trackError, setTrackError] = useState("");

  const mockIncidents = useMemo(() => generateIncidents(30), []);
  const stations = useMemo(() => generateStations(), []);

  const handleAnswer = (yes: boolean) => {
    if (yes) {
      setResult(wizardQuestions[wizardStep]);
      setWizardStep(-1);
    } else if (wizardStep < wizardQuestions.length - 1) {
      setWizardStep(wizardStep + 1);
    } else {
      setResult({ q: "", risk: "low", advice: "Based on your answers, you appear safe. Stay vigilant and follow the safety tips below." });
      setWizardStep(-1);
    }
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const station = stations[Math.floor(Math.random() * stations.length)];
    const incId = `INC-${String(Math.floor(Math.random() * 900000) + 100000)}`;
    setAssignedStation(station);
    setSubmittedIncidentId(incId);
    setReportSubmitted(true);
  };

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError("");
    const found = mockIncidents.find(inc => inc.id === trackingId.toUpperCase());
    if (found) {
      setTrackedIncident(found);
    } else {
      // Show a demo incident for any input
      setTrackedIncident(mockIncidents[0]);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative bg-secondary/50 border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-mono mb-4">
            <Shield className="w-3.5 h-3.5" /> NCRP × I4C Citizen Portal
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Citizen Cyber Fraud Helpdesk
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
            Report cyber fraud incidents, track your complaints, and stay informed about the latest scams. Your data is protected — we never expose PII publicly.
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-secondary/50 border border-border">
            <TabsTrigger value="awareness" className="font-mono text-xs gap-1.5 data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <Shield className="w-3.5 h-3.5" /> Awareness
            </TabsTrigger>
            <TabsTrigger value="report" className="font-mono text-xs gap-1.5 data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <Send className="w-3.5 h-3.5" /> Report Incident
            </TabsTrigger>
            <TabsTrigger value="track" className="font-mono text-xs gap-1.5 data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <Search className="w-3.5 h-3.5" /> Track Incident
            </TabsTrigger>
          </TabsList>

          {/* ─── Awareness Tab ─── */}
          <TabsContent value="awareness" className="space-y-8">
            {/* Wizard */}
            <section className="glass-panel p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-threat-medium" /> Scam Self-Check Wizard
              </h2>
              {wizardStep < 0 && !result && (
                <Button onClick={() => { setWizardStep(0); setResult(null); }} variant="outline" className="gap-2">
                  Start Self-Check <ChevronRight className="w-4 h-4" />
                </Button>
              )}
              {wizardStep >= 0 && (
                <div className="space-y-4 animate-slide-up">
                  <p className="text-foreground">{wizardQuestions[wizardStep].q}</p>
                  <div className="flex gap-3">
                    <Button onClick={() => handleAnswer(true)} variant="destructive" size="sm">Yes</Button>
                    <Button onClick={() => handleAnswer(false)} variant="outline" size="sm">No</Button>
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">Question {wizardStep + 1} of {wizardQuestions.length}</p>
                </div>
              )}
              {result && (
                <div className={cn(
                  "p-4 rounded-md border mt-4 animate-slide-up",
                  result.risk === "critical" ? "bg-destructive/10 border-destructive/30" :
                  result.risk === "high" ? "threat-badge-high" :
                  result.risk === "medium" ? "threat-badge-medium" :
                  "threat-badge-low"
                )}>
                  <p className="font-medium text-sm mb-1">
                    {result.risk === "low" ? "✅ You appear safe" : `⚠️ Risk Level: ${result.risk.toUpperCase()}`}
                  </p>
                  <p className="text-sm">{result.advice}</p>
                  {result.risk !== "low" && (
                    <p className="text-xs mt-3 text-muted-foreground">
                      Helpline: <strong>1930</strong> | Report: <a href="https://cybercrime.gov.in" className="text-primary underline" target="_blank">cybercrime.gov.in</a>
                    </p>
                  )}
                  <Button variant="ghost" size="sm" className="mt-2" onClick={() => { setResult(null); setWizardStep(0); }}>
                    Restart Wizard
                  </Button>
                </div>
              )}
            </section>

            {/* Safety Tips */}
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4">Stay Safe — Key Tips</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {safetyTips.map((tip) => (
                  <div key={tip.title} className="glass-panel p-4 space-y-2 hover:border-primary/30 transition-colors">
                    <div className="text-2xl">{tip.icon}</div>
                    <h3 className="text-sm font-semibold text-foreground">{tip.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{tip.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Helpline */}
            <section className="glass-panel p-6 text-center">
              <h2 className="text-lg font-semibold text-foreground mb-2">Need Help?</h2>
              <p className="text-muted-foreground text-sm mb-4">If you've been a victim, act immediately.</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-md bg-primary/10 text-primary font-mono text-sm">
                  <Phone className="w-4 h-4" /> Helpline: 1930
                </div>
                <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-md bg-secondary text-secondary-foreground font-mono text-sm hover:bg-accent transition-colors">
                  <Mail className="w-4 h-4" /> cybercrime.gov.in <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </section>
          </TabsContent>

          {/* ─── Report Incident Tab ─── */}
          <TabsContent value="report" className="space-y-6">
            {!reportSubmitted ? (
              <form onSubmit={handleReportSubmit} className="glass-panel p-6 space-y-5 animate-slide-up">
                <div>
                  <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" /> Report a Cyber Fraud Incident
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">Your personal details are encrypted and never displayed publicly.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Full Name *</label>
                    <Input required value={reportForm.name} onChange={e => setReportForm(f => ({ ...f, name: e.target.value }))} placeholder="Your full name" maxLength={100} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Phone Number *</label>
                    <Input required value={reportForm.phone} onChange={e => setReportForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91-XXXXX-XXXXX" maxLength={15} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Email</label>
                    <Input type="email" value={reportForm.email} onChange={e => setReportForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" maxLength={255} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Fraud Category *</label>
                    <select required value={reportForm.category} onChange={e => setReportForm(f => ({ ...f, category: e.target.value }))}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="">Select category</option>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Amount Lost (₹)</label>
                    <Input type="number" min="0" value={reportForm.amountLost} onChange={e => setReportForm(f => ({ ...f, amountLost: e.target.value }))} placeholder="0" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Suspect Info</label>
                    <Input value={reportForm.suspectInfo} onChange={e => setReportForm(f => ({ ...f, suspectInfo: e.target.value }))} placeholder="Phone number, UPI ID, or name" maxLength={200} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Incident Description *</label>
                  <textarea required value={reportForm.description} onChange={e => setReportForm(f => ({ ...f, description: e.target.value }))}
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    placeholder="Describe what happened in detail..." maxLength={2000}
                  />
                </div>

                <div className="glass-panel p-3 flex items-center gap-3 border-dashed">
                  <Upload className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs font-medium text-foreground">Attach Evidence (Demo)</p>
                    <p className="text-xs text-muted-foreground">Screenshots, bank statements, chat logs — up to 10 MB each</p>
                  </div>
                </div>

                <Button type="submit" className="w-full gap-2">
                  <Send className="w-4 h-4" /> Submit Incident Report
                </Button>
              </form>
            ) : (
              <div className="glass-panel p-8 text-center space-y-6 animate-slide-up">
                <div className="w-16 h-16 mx-auto rounded-full bg-threat-low/20 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-threat-low" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">Incident Reported Successfully</h2>
                  <p className="text-sm text-muted-foreground mt-1">Your complaint has been registered and routed.</p>
                </div>

                <div className="glass-panel p-4 text-left max-w-md mx-auto space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Incident ID</span>
                    <span className="font-mono font-bold text-primary">{submittedIncidentId}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Status</span>
                    <span className="px-2 py-0.5 rounded text-xs bg-primary/20 text-primary">Submitted</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Category</span>
                    <span className="text-foreground">{reportForm.category}</span>
                  </div>
                </div>

                {assignedStation && (
                  <div className="glass-panel p-4 text-left max-w-md mx-auto border-primary/30">
                    <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-primary" /> Assigned Station (Jurisdiction Routing)
                    </h3>
                    <div className="space-y-1.5 text-sm">
                      <p className="text-foreground font-medium">{assignedStation.name}</p>
                      <p className="text-muted-foreground text-xs">{assignedStation.address}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="flex items-center gap-1 text-xs text-primary font-mono">
                          <Phone className="w-3 h-3" /> {assignedStation.phone}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                          <Mail className="w-3 h-3" /> {assignedStation.email}
                        </span>
                      </div>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-mono bg-secondary text-secondary-foreground uppercase">
                        {assignedStation.type}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-center gap-3">
                  <Button variant="outline" onClick={() => { setReportSubmitted(false); setReportForm({ name: "", phone: "", email: "", category: "", description: "", amountLost: "", suspectInfo: "" }); }}>
                    Report Another
                  </Button>
                  <Button onClick={() => { setActiveTab("track"); setTrackingId(submittedIncidentId); }}>
                    Track This Incident
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>

          {/* ─── Track Incident Tab ─── */}
          <TabsContent value="track" className="space-y-6">
            <div className="glass-panel p-6 animate-slide-up">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Search className="w-5 h-5 text-primary" /> Track Your Incident
              </h2>
              <form onSubmit={handleTrackSubmit} className="flex gap-3">
                <Input value={trackingId} onChange={e => setTrackingId(e.target.value)} placeholder="Enter Incident ID (e.g. INC-002000)" className="flex-1" required maxLength={20} />
                <Button type="submit" className="gap-2"><Search className="w-4 h-4" /> Search</Button>
              </form>
              {trackError && <p className="text-sm text-destructive mt-2">{trackError}</p>}
            </div>

            {trackedIncident && (
              <div className="glass-panel p-6 space-y-4 animate-slide-up">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-foreground font-mono">{trackedIncident.id}</h3>
                    <p className="text-xs text-muted-foreground">{trackedIncident.category} • {new Date(trackedIncident.submittedAt).toLocaleDateString("en-IN")}</p>
                  </div>
                  <span className={cn("px-3 py-1 rounded-full text-xs font-mono", STATUS_LABELS[trackedIncident.status].color)}>
                    {STATUS_LABELS[trackedIncident.status].label}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="glass-panel p-3">
                    <p className="text-[10px] text-muted-foreground font-mono uppercase">Priority</p>
                    <p className={cn("text-sm font-bold", 
                      trackedIncident.priority === "critical" ? "text-destructive" :
                      trackedIncident.priority === "high" ? "text-threat-high" :
                      trackedIncident.priority === "medium" ? "text-threat-medium" : "text-threat-low"
                    )}>{trackedIncident.priority.toUpperCase()}</p>
                  </div>
                  <div className="glass-panel p-3">
                    <p className="text-[10px] text-muted-foreground font-mono uppercase">Amount Lost</p>
                    <p className="text-sm font-bold text-foreground font-mono">₹{trackedIncident.amountLost.toLocaleString("en-IN")}</p>
                  </div>
                  <div className="glass-panel p-3">
                    <p className="text-[10px] text-muted-foreground font-mono uppercase">Account</p>
                    <p className="text-sm font-mono text-foreground">{trackedIncident.maskedAccount}</p>
                  </div>
                  <div className="glass-panel p-3">
                    <p className="text-[10px] text-muted-foreground font-mono uppercase">Station</p>
                    <p className="text-sm text-foreground truncate">{trackedIncident.assignedStation}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Description</p>
                  <p className="text-sm text-foreground">{trackedIncident.description}</p>
                </div>

                {/* Status Timeline */}
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-3">Status Timeline</p>
                  <div className="flex items-center gap-2">
                    {(["submitted", "under-review", "investigating", "resolved", "closed"] as Incident["status"][]).map((status, i) => {
                      const idx = (["submitted", "under-review", "investigating", "resolved", "closed"] as Incident["status"][]).indexOf(trackedIncident.status);
                      const isComplete = i <= idx;
                      return (
                        <div key={status} className="flex items-center gap-2 flex-1">
                          <div className={cn(
                            "w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0",
                            isComplete ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                          )}>
                            {isComplete ? <CheckCircle className="w-3.5 h-3.5" /> : i + 1}
                          </div>
                          {i < 4 && <div className={cn("h-0.5 flex-1", isComplete ? "bg-primary" : "bg-border")} />}
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between mt-1">
                    {["Submitted", "Review", "Investigating", "Resolved", "Closed"].map(l => (
                      <span key={l} className="text-[9px] text-muted-foreground font-mono">{l}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
