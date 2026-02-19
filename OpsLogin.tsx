import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, ShieldAlert, Lock, User, Building, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Role = "ADMIN" | "INVESTIGATOR" | "BANK_OFFICER" | "I4C_OFFICER";

const ROLES: { value: Role; label: string; desc: string; icon: React.ElementType }[] = [
  { value: "ADMIN", label: "Administrator", desc: "Full system access & configuration", icon: ShieldAlert },
  { value: "INVESTIGATOR", label: "Investigator", desc: "Case management & evidence review", icon: User },
  { value: "BANK_OFFICER", label: "Bank Officer", desc: "Financial alerts & freeze actions", icon: Building },
  { value: "I4C_OFFICER", label: "I4C Officer", desc: "National coordination & oversight", icon: Shield },
];

export default function OpsLogin() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<Role>("INVESTIGATOR");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please enter credentials.");
      return;
    }
    // Demo: any credentials work — just navigate to dashboard
    console.log(`[DEMO] Ops login: ${email} as ${selectedRole}`);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background grid-pattern flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6 animate-slide-up">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
            <ShieldAlert className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Operations Portal</h1>
          <p className="text-xs text-muted-foreground font-mono">NCRP × I4C — Secure Access</p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-2">
          {ROLES.map((role) => (
            <button
              key={role.value}
              onClick={() => setSelectedRole(role.value)}
              className={cn(
                "glass-panel p-3 text-left transition-all",
                selectedRole === role.value
                  ? "border-primary/50 bg-primary/5 glow-primary"
                  : "hover:border-muted-foreground/30"
              )}
            >
              <role.icon className={cn("w-4 h-4 mb-1", selectedRole === role.value ? "text-primary" : "text-muted-foreground")} />
              <p className="text-xs font-semibold text-foreground">{role.label}</p>
              <p className="text-[10px] text-muted-foreground leading-tight">{role.desc}</p>
            </button>
          ))}
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="glass-panel p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Email / Officer ID</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="officer@ncrp.gov.in" className="pl-9" maxLength={255} />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="pl-9 pr-9" maxLength={128} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button type="submit" className="w-full gap-2">
            <Lock className="w-4 h-4" /> Sign In as {selectedRole.replace("_", " ")}
          </Button>
          <p className="text-[10px] text-center text-muted-foreground">Demo mode — any credentials accepted</p>
        </form>

        <p className="text-center text-xs text-muted-foreground">
          Are you a citizen? <a href="/citizen" className="text-primary underline">Go to Citizen Portal →</a>
        </p>
      </div>
    </div>
  );
}