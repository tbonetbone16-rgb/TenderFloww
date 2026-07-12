import { useState, useEffect } from "react";
import { 
  Building2, Search, FileText, Upload, Shield, Layers, HelpCircle, 
  BarChart3, Calendar as CalendarIcon, Clock, ArrowRight, CheckCircle2, 
  AlertTriangle, Users, Heart, Power, Sparkles, Bot, ShieldCheck, Mail, Landmark, X, ShieldAlert,
  Brain
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from "recharts";

// Interfaces and Mock Data
import { CompanyProfile, Tender, UploadedDocument, SecurityLog, TenderAnalysis } from "./types";
import { SAMPLE_TENDERS, SAMPLE_DOCUMENTS, SAMPLE_SECURITY_LOGS, SAMPLE_COMPANY_PROFILE } from "./sampleData";

// Modular Components
import AuthGate from "./components/AuthGate";
import SetupWizard from "./components/SetupWizard";
import KnowledgeBaseView from "./components/KnowledgeBaseView";
import TenderDiscovery from "./components/TenderDiscovery";
import ProposalGeneratorView from "./components/ProposalGeneratorView";
import InvoiceForgeView from "./components/InvoiceForgeView";
import DocumentManagerView from "./components/DocumentManagerView";
import SecurityAndLogsView from "./components/SecurityAndLogsView";
import CoPilotChat from "./components/CoPilotChat";
import SaaSLandingPage, { TenderFlowLogo } from "./components/SaaSLandingPage";
import TenderTimelineView from "./components/TenderTimelineView";
import ExecutiveDashboardView from "./components/ExecutiveDashboardView";
import CollaborationCenterView from "./components/CollaborationCenterView";
import AIRiskCenterView from "./components/AIRiskCenterView";
import TenderIntelligenceView from "./components/TenderIntelligenceView";

export default function App() {
  // Authentication & Onboarding state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [setupComplete, setSetupComplete] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>({ name: "", email: "" });
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Core Business State
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile>(SAMPLE_COMPANY_PROFILE);
  const [tenders, setTenders] = useState<Tender[]>(SAMPLE_TENDERS);
  const [files, setFiles] = useState<UploadedDocument[]>(SAMPLE_DOCUMENTS);
  const [logs, setLogs] = useState<SecurityLog[]>(SAMPLE_SECURITY_LOGS);
  
  // Navigation & Details state
  const [activeTab, setActiveTab] = useState<string>("Dashboard");
  const [selectedTender, setSelectedTender] = useState<Tender | null>(null);
  const [analyzedReports, setAnalyzedReports] = useState<{ [tenderId: string]: TenderAnalysis }>({});
  const [showCoPilot, setShowCoPilot] = useState(false);
  const [brandingMode, setBrandingMode] = useState(false);
  const [showMorningBriefing, setShowMorningBriefing] = useState(true);
  const [showTimelineModal, setShowTimelineModal] = useState(false);
  const [isTabLoading, setIsTabLoading] = useState(false);

  const handleTabChange = (tabName: string) => {
    setIsTabLoading(true);
    setActiveTab(tabName);
    setTimeout(() => {
      setIsTabLoading(false);
    }, 300);
  };

  // Load state from local storage on bootstrap
  useEffect(() => {
    const savedProfile = localStorage.getItem("tender_assistant_company_profile");
    const savedSetup = localStorage.getItem("tender_assistant_setup_complete");
    const savedAuth = localStorage.getItem("tender_assistant_is_authenticated");
    const savedUser = localStorage.getItem("tender_assistant_current_user");

    if (savedProfile) setCompanyProfile(JSON.parse(savedProfile));
    if (savedSetup === "true") setSetupComplete(true);
    if (savedAuth === "true") setIsAuthenticated(true);
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  // System Audit Logger
  const handleLogAudit = (action: string, detail: string) => {
    const newLog: SecurityLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      user: currentUser.name || "System Operator",
      email: currentUser.email || "ops@tenderforce.co.za",
      action,
      ipAddress: "197.185.101.4",
      timestamp: new Date().toISOString(),
      status: "Success"
    };
    const updated = [newLog, ...logs];
    setLogs(updated);
    localStorage.setItem("tender_assistant_logs", JSON.stringify(updated));
  };

  const handleLogin = (user: any) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    localStorage.setItem("tender_assistant_is_authenticated", "true");
    localStorage.setItem("tender_assistant_current_user", JSON.stringify(user));
    handleLogAudit("User Login Authenticated", "Social credential sign-on and 2FA authorization verified.");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowAuthModal(false);
    localStorage.removeItem("tender_assistant_is_authenticated");
    localStorage.removeItem("tender_assistant_current_user");
    handleLogAudit("User Logout Executed", "De-authenticated active session token.");
  };

  const handleSetupComplete = (profile: CompanyProfile) => {
    setCompanyProfile(profile);
    setSetupComplete(true);
    localStorage.setItem("tender_assistant_company_profile", JSON.stringify(profile));
    localStorage.setItem("tender_assistant_setup_complete", "true");
    setActiveTab("Dashboard");
    handleLogAudit("Company Profile Configured", "AI intelligence crawl completed. Generated complete corporate knowledge base.");
  };

  const handleWipeCompanyData = () => {
    // Clear state
    setCompanyProfile({
      name: "",
      industry: "Information Technology",
      website: "",
      country: "South Africa",
      companySize: "11-50 employees",
      businessEmail: "",
      logoUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&h=120&q=80",
      companyOverview: "",
      services: [],
      technicalCapabilities: [],
      certifications: [],
      pastProjects: [],
      keyStaff: []
    });
    setSetupComplete(false);
    setSelectedTender(null);
    setAnalyzedReports({});
    setActiveTab("Dashboard");

    localStorage.removeItem("tender_assistant_company_profile");
    localStorage.removeItem("tender_assistant_setup_complete");

    handleLogAudit("Hard Data Wipe Completed", "Purged client cache, credentials and all saved drafts.");
  };

  const handleUploadFile = (newFile: UploadedDocument) => {
    setFiles([newFile, ...files]);
  };

  const handleDeleteFile = (fileId: string) => {
    const filtered = files.filter(f => f.id !== fileId);
    setFiles(filtered);
    handleLogAudit("Deleted Statutory Document", "Removed statutory credentials file from compliance registry.");
  };

  const handleTenderSelect = (tender: Tender) => {
    setSelectedTender(tender);
  };

  const handleUpdateTenderStatus = (tenderId: string, status: Tender["status"]) => {
    const updated = tenders.map(t => t.id === tenderId ? { ...t, status } : t);
    setTenders(updated);
    handleLogAudit("Updated Tender Status", `Opportunity flag altered to ${status}.`);
  };

  const handleAnalyzeTender = (tenderId: string, analysis: TenderAnalysis) => {
    setAnalyzedReports({
      ...analyzedReports,
      [tenderId]: analysis
    });
  };

  const handleClearLogs = () => {
    setLogs([
      {
        id: "log-sys-reset",
        user: "System Admin",
        email: "ops@tenderforce.co.za",
        action: "Cleared Governance Audit Ledger",
        ipAddress: "127.0.0.1",
        timestamp: new Date().toISOString(),
        status: "Verified Safe"
      }
    ]);
  };

  // Recharts analytics data
  const chartData = [
    { name: "SAPS Cloud", probability: 85, compliance: 100 },
    { name: "Municipal ICT", probability: 70, compliance: 90 },
    { name: "Durban Health", probability: 45, compliance: 80 },
    { name: "Transnet Logistics", probability: 60, compliance: 95 }
  ];

  const pieData = [
    { name: "Government", value: 3 },
    { name: "Municipal", value: 2 },
    { name: "Private Sector", value: 1 }
  ];
  const COLORS = ["#0F172A", "#2563EB", "#10B981"];

  // Render Authentication Wall
  if (!isAuthenticated) {
    return (
      <div className="relative">
        <SaaSLandingPage 
          onSignInClick={() => setShowAuthModal(true)} 
          onBookDemoClick={() => setShowAuthModal(true)} 
        />
        
        {showAuthModal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="relative w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl border border-slate-700/50">
              {/* Close Button to return to SaaS Landing Page */}
              <button 
                onClick={() => setShowAuthModal(false)}
                className="absolute top-4 right-4 z-50 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white p-2.5 rounded-full transition-all border border-slate-700/60 cursor-pointer shadow-lg"
                title="Return to Landing Page"
              >
                <span className="sr-only">Close Secure Login</span>
                <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <AuthGate 
                onLoginSuccess={(user) => {
                  handleLogin(user);
                  setShowAuthModal(false);
                }} 
                onClose={() => setShowAuthModal(false)}
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // Render Company Setup Onboarding Wall
  if (!setupComplete) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
        {/* Simple Header */}
        <header className="bg-[#0F172A] text-white px-6 py-4 flex items-center justify-between border-b border-slate-950">
          <TenderFlowLogo isMonochrome={true} />
          <button onClick={handleLogout} className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 font-bold cursor-pointer">
            <Power className="h-4 w-4" /> Sign Out
          </button>
        </header>

        <main className="flex-1 p-6 md:p-12 flex flex-col justify-center">
          <SetupWizard onSetupComplete={handleSetupComplete} initialProfile={companyProfile} />
        </main>

        <footer className="py-4 border-t border-slate-200 text-center text-[10px] text-slate-400 font-semibold bg-white">
          Secured Platform Server • Level 1 B-BBEE Procurement Specialist
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      
      {/* Platform Header */}
      <header className="bg-[#0F172A] text-white px-6 py-3.5 flex items-center justify-between border-b border-slate-950 shrink-0 select-none">
        <div className="flex items-center gap-3">
          <TenderFlowLogo isMonochrome={true} />
          <div className="border-l border-slate-800 pl-3">
            <span className="bg-[#2563EB]/25 text-[#2563EB] text-[9px] font-black px-1.5 py-0.5 rounded border border-[#2563EB]/40">ENTERPRISE CONSOLE</span>
            <p className="text-[10px] text-slate-400 mt-0.5">Active Workspace: <strong>{companyProfile.name}</strong></p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Quick status dashboard indicators */}
          <div className="hidden md:flex items-center gap-2 text-[10px] text-slate-400 font-semibold border-r border-slate-800 pr-4">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> SARS Status: Clear
            </span>
            <span className="flex items-center gap-1 ml-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" /> Active Bids: {tenders.filter(t => t.status === "Saved").length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCoPilot(!showCoPilot)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                showCoPilot 
                  ? "bg-brand-blue text-white shadow-md shadow-blue-100" 
                  : "bg-slate-800 hover:bg-slate-700 text-slate-300"
              }`}
            >
              <Bot className="h-4 w-4" />
              AI Co-Pilot
            </button>

            <button
              onClick={handleLogout}
              className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded-xl transition-all"
              title="De-authenticate"
            >
              <Power className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Navigation Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 select-none hidden lg:flex">
          <div className="p-4 space-y-6">
            
            {/* Nav Tabs List */}
            <div className="space-y-1">
              <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest px-3.5 mb-2">Primary Operations</p>
              
              {[
                { name: "Dashboard", icon: BarChart3 },
                { name: "Collaboration Center", icon: Users },
                { name: "AI Risk Center", icon: ShieldAlert },
                { name: "Tender Intelligence", icon: Brain },
                { name: "Discovery Hub", icon: Search },
                { name: "Bid Writer", icon: FileText },
                { name: "Tender Timeline", icon: Clock },
                { name: "InvoiceForge AI", icon: Layers },
                { name: "Document Vault", icon: Upload },
                { name: "Security & Logs", icon: Shield },
                { name: "Public SaaS Portal", icon: Landmark }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.name}
                    onClick={() => handleTabChange(tab.name)}
                    className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                      activeTab === tab.name
                        ? "bg-[#0F172A] text-white shadow-premium"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    {tab.name}
                  </button>
                );
              })}
            </div>

            {/* Selected Active Tender Widget */}
            {selectedTender && (
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="flex justify-between items-start gap-1">
                  <span className="text-[8px] font-bold uppercase tracking-wider bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded">
                    Active selection
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">Ref: {selectedTender.number}</span>
                </div>
                <h4 className="text-xs font-extrabold text-slate-900 line-clamp-2 leading-snug">{selectedTender.title}</h4>
                <p className="text-[10px] text-slate-500 truncate">{selectedTender.organization}</p>
                
                <button
                  onClick={() => handleTabChange("Bid Writer")}
                  className="w-full mt-1.5 py-1.5 bg-blue-50 text-[#2563EB] text-[10px] font-bold rounded-lg flex items-center justify-center gap-1 border border-blue-200 hover:bg-blue-100 transition-all cursor-pointer"
                >
                  Draft Bid Section <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* User profile identifier */}
          <div className="p-4 border-t border-slate-100 flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-blue text-white font-extrabold text-xs rounded-full flex items-center justify-center border border-brand-blue/35">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-400 truncate">{currentUser.email}</p>
            </div>
          </div>
        </aside>

        {/* Central Component Canvas Viewport */}
        <main className={`flex-1 overflow-y-auto ${activeTab === "Public SaaS Portal" ? "" : "p-6 md:p-8 space-y-6"}`}>
          {isTabLoading && activeTab !== "Public SaaS Portal" ? (
            <div className="space-y-6">
              {/* Elegant Skeleton layout */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-premium flex items-center justify-between">
                <div className="space-y-2.5 w-1/3">
                  <div className="h-4.5 bg-slate-200 rounded-lg w-2/3 skeleton-loader" />
                  <div className="h-3 bg-slate-100 rounded-md w-1/2 skeleton-loader" />
                </div>
                <div className="h-9 bg-slate-200 rounded-xl w-32 skeleton-loader" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-28 bg-white rounded-2xl border border-slate-200/80 shadow-premium p-5 space-y-3.5">
                    <div className="h-3 bg-slate-200 rounded w-1/3 skeleton-loader" />
                    <div className="h-7 bg-slate-100 rounded w-1/2 skeleton-loader" />
                  </div>
                ))}
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-premium space-y-4">
                <div className="h-4.5 bg-slate-200 rounded w-1/5 skeleton-loader" />
                <div className="space-y-3">
                  <div className="h-14 bg-slate-50 rounded-xl border border-slate-100/80 skeleton-loader" />
                  <div className="h-14 bg-slate-50 rounded-xl border border-slate-100/80 skeleton-loader" />
                  <div className="h-14 bg-slate-50 rounded-xl border border-slate-100/80 skeleton-loader" />
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Main Workspace Render */}
              {activeTab === "Dashboard" && (
            <div id="dashboard-tab" className="space-y-6">
              
              {/* Header greeting */}
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                  <h1 className="text-xl font-bold text-slate-950 flex items-center gap-2">
                    Welcome back, {currentUser.name} <Sparkles className="h-5 w-5 text-brand-blue animate-pulse" />
                  </h1>
                  <p className="text-slate-500 text-xs">Enterprise Tender intelligence suite. Your organizational data is fully mapped & compliant.</p>
                </div>
                <div className="text-[11px] text-slate-400 font-bold bg-white px-3 py-1.5 rounded-xl border border-slate-200 flex items-center gap-1.5 shrink-0 shadow-sm">
                  <Clock className="h-4 w-4 text-brand-blue" />
                  Operator Session Secured: AES-256 Enabled
                </div>
              </div>

              {/* Proactive AI Bid Manager Daily Briefing */}
              {showMorningBriefing && (
                <div className="bg-[#0F172A] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6 relative overflow-hidden animate-in fade-in slide-in-from-top-3 duration-500">
                  {/* Subtle background glow */}
                  <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                  
                  {/* Header row with logo status */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30">
                        <Bot className="h-5 w-5 animate-pulse" />
                      </div>
                      <div>
                        <span className="text-[9px] font-black uppercase tracking-widest bg-blue-600/30 text-blue-300 px-2 py-0.5 rounded-md border border-blue-500/30">AI PROACTIVE AGENT</span>
                        <h2 className="text-sm font-black text-white mt-1">Autonomous Morning Briefing</h2>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setShowMorningBriefing(false);
                        handleLogAudit("Dismissed Daily Briefing", "AI Bid Manager session briefing dismissed by operator.");
                      }}
                      className="text-slate-400 hover:text-white p-1.5 bg-slate-800/40 hover:bg-slate-800 rounded-lg border border-slate-800 transition-all cursor-pointer"
                      title="Dismiss Briefing"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Body message */}
                  <div className="space-y-4 relative z-10">
                    <p className="text-slate-200 text-xs font-semibold leading-relaxed">
                      Good morning, <span className="text-white font-extrabold">{currentUser.name}</span>. The TenderFlow engine has completed its midnight audit. Based on current statutory files and live listings, here is your executive overview:
                    </p>

                    {/* Counts List */}
                    <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-3.5">
                      
                      <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80 flex items-start gap-3">
                        <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded-lg">
                          <Search className="h-4.5 w-4.5 animate-pulse" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 block">Opportunities</span>
                          <span className="text-base font-black text-white">4 New Listings</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80 flex items-start gap-3">
                        <div className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg">
                          <Clock className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 block">Closing Soon</span>
                          <span className="text-base font-black text-white">2 Bids Closing</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80 flex items-start gap-3">
                        <div className="p-1.5 bg-red-500/10 text-red-400 rounded-lg">
                          <AlertTriangle className="h-4.5 w-4.5 animate-bounce" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 block">Statutory Gaps</span>
                          <span className="text-base font-black text-red-400">1 Missing Doc</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80 flex items-start gap-3">
                        <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
                          <FileText className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 block">Bid Tasks</span>
                          <span className="text-base font-black text-emerald-400">3 Remaining</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80 flex items-start gap-3 sm:col-span-2 md:col-span-1">
                        <div className="p-1.5 bg-purple-500/10 text-purple-400 rounded-lg">
                          <ShieldCheck className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 block">Clarifications</span>
                          <span className="text-base font-black text-purple-400">1 Deadline</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Priority Recommendations Box */}
                  <div className="bg-gradient-to-r from-[#1E293B] to-[#0F172A] p-4.5 rounded-xl border border-blue-500/25 space-y-2 relative z-10">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="text-blue-400 h-4 w-4 animate-bounce" />
                      <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Suggested Priority Recommendation</span>
                    </div>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                      <div>
                        <h3 className="text-sm font-black text-white">National Health Records Modernization</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">Ref: NDOH/IT-2026/089 • Estimated Opportunity Value: <strong className="text-emerald-400">R45,000,000</strong></p>
                        <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                          <strong>Reason:</strong> Highest calculated probability of winning (85%) with complete mapping of mandatory ISO clearances. COIDA missing gap can be sub-contracted instantly.
                        </p>
                      </div>
                      <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold px-3 py-1 rounded-full shrink-0">
                        85% SUCCESS PROBABILITY
                      </span>
                    </div>
                  </div>

                  {/* Operational Action Buttons */}
                  <div className="flex flex-wrap gap-3 pt-2 relative z-10 border-t border-slate-800">
                    <button 
                      onClick={() => {
                        const priorityTender = tenders.find(t => t.number === "NDOH/IT-2026/089") || tenders[0];
                        setSelectedTender(priorityTender);
                        setActiveTab("Discovery Hub");
                        handleLogAudit("Briefing Action: Review Tender", "Navigated to Discovery Hub to review suggested high probability tender.");
                      }}
                      className="bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs py-2.5 px-4.5 rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-blue-900/30 cursor-pointer"
                    >
                      <Search className="h-4 w-4" /> Review Tender
                    </button>
                    
                    <button 
                      onClick={() => {
                        const priorityTender = tenders.find(t => t.number === "NDOH/IT-2026/089") || tenders[0];
                        setSelectedTender(priorityTender);
                        setActiveTab("Bid Writer");
                        handleLogAudit("Briefing Action: Generate Proposal", "Navigated to Proposal Generator to compose tender compliance response.");
                      }}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs py-2.5 px-4.5 rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-emerald-900/30 cursor-pointer"
                    >
                      <FileText className="h-4 w-4" /> Generate Proposal
                    </button>
                    
                    <button 
                      onClick={() => {
                        setShowTimelineModal(true);
                        handleLogAudit("Briefing Action: View Timeline", "Triggered interactive bid timeline and briefing milestones tracker.");
                      }}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold text-xs py-2.5 px-4.5 rounded-xl flex items-center gap-1.5 border border-slate-700 transition-all cursor-pointer"
                    >
                      <Clock className="h-4 w-4 text-blue-400" /> View Timeline
                    </button>

                    <button 
                      onClick={() => {
                        setShowMorningBriefing(false);
                        handleLogAudit("Briefing Action: Dismiss", "AI Bid Manager morning briefing dismissed from central dashboard console.");
                      }}
                      className="bg-transparent hover:bg-slate-800/50 text-slate-400 hover:text-slate-200 font-extrabold text-xs py-2.5 px-4 rounded-xl transition-all cursor-pointer ml-auto"
                    >
                      Dismiss
                    </button>
                  </div>

                </div>
              )}

              {/* Executive C-Suite Dashboard Panel */}
              <ExecutiveDashboardView
                tenders={tenders}
                selectedTender={selectedTender}
                onTenderSelect={handleTenderSelect}
                onLogAudit={handleLogAudit}
                files={files}
                companyProfile={companyProfile}
                setActiveTab={setActiveTab}
              />

            </div>
          )}

          {activeTab === "Collaboration Center" && (
            <CollaborationCenterView
              tenders={tenders}
              files={files}
              onLogAudit={handleLogAudit}
            />
          )}

          {activeTab === "AI Risk Center" && (
            <AIRiskCenterView
              tenders={tenders}
              files={files}
              companyProfile={companyProfile}
              onLogAudit={handleLogAudit}
            />
          )}

          {activeTab === "Tender Intelligence" && (
            <TenderIntelligenceView
              tenders={tenders}
              companyProfile={companyProfile}
              files={files}
              onLogAudit={handleLogAudit}
            />
          )}

          {activeTab === "Discovery Hub" && (
            <TenderDiscovery
              companyProfile={companyProfile}
              tenders={tenders}
              onTenderSelect={handleTenderSelect}
              selectedTender={selectedTender}
              onUpdateTenderStatus={handleUpdateTenderStatus}
              onAnalyzeTender={handleAnalyzeTender}
              analyzedReports={analyzedReports}
              onLogAudit={handleLogAudit}
              files={files}
              onUploadFile={handleUploadFile}
            />
          )}

          {activeTab === "Bid Writer" && (
            <div className="space-y-4">
              <div>
                <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-brand-blue" /> AI Proposal Writing Workshop
                </h1>
                <p className="text-slate-500 text-xs">Choose the RFP target document sector to compile high-integrity statutory submission text automatically.</p>
              </div>

              <ProposalGeneratorView
                selectedTender={selectedTender}
                companyProfile={companyProfile}
                onLogAudit={handleLogAudit}
              />
            </div>
          )}

          {activeTab === "Tender Timeline" && (
            <div className="space-y-4">
              <div>
                <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-brand-blue" /> Bid Lifecycle Timeline Planner
                </h1>
                <p className="text-slate-500 text-xs">A comprehensive dynamic SLA timeline matching RFP compliance thresholds with interactive drag editing.</p>
              </div>

              <TenderTimelineView
                selectedTender={selectedTender}
                tenders={tenders}
                onTenderSelect={handleTenderSelect}
                onLogAudit={handleLogAudit}
              />
            </div>
          )}

          {activeTab === "InvoiceForge AI" && (
            <InvoiceForgeView
              onLogAudit={handleLogAudit}
              brandingMode={brandingMode}
              onToggleBrandingMode={() => setBrandingMode(!brandingMode)}
            />
          )}

          {activeTab === "Document Vault" && (
            <DocumentManagerView
              files={files}
              onUploadFile={handleUploadFile}
              onDeleteFile={handleDeleteFile}
              onLogAudit={handleLogAudit}
            />
          )}

          {activeTab === "Security & Logs" && (
            <SecurityAndLogsView
              logs={logs}
              onClearLogs={handleClearLogs}
              onWipeCompanyData={handleWipeCompanyData}
              onLogAudit={handleLogAudit}
            />
          )}

          {activeTab === "Public SaaS Portal" && (
            <SaaSLandingPage 
              onSignInClick={() => {}} 
              onBookDemoClick={() => {}} 
              isAuthenticated={true}
              onBackToConsoleClick={() => handleTabChange("Dashboard")}
            />
          )}

            </>
          )}
        </main>

        {/* Collapsible right sidebar Co-Pilot chat */}
        {showCoPilot && (
          <aside className="w-96 bg-white border-l border-slate-200 shrink-0 flex flex-col p-4 shadow-xl z-10">
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <Bot className="h-4 w-4 text-brand-blue" /> Dynamic Context Chat
              </span>
              <button onClick={() => setShowCoPilot(false)} className="text-xs text-slate-400 hover:text-slate-700 font-bold">
                Close Co-Pilot
              </button>
            </div>
            
            <CoPilotChat
              companyProfile={companyProfile}
              selectedTender={selectedTender}
              onLogAudit={handleLogAudit}
            />
          </aside>
        )}

      </div>

      {/* Interactive Timeline Modal Popup */}
      {showTimelineModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200 overflow-y-auto">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-4xl w-full overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="bg-[#0F172A] text-white p-5 flex justify-between items-center border-b border-slate-950">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-400 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-sm text-white">Interactive Bid SLA Timeline</h3>
                  <p className="text-[10px] text-slate-400">Continuous AI scanning of mandatory statutory milestones</p>
                </div>
              </div>
              <button 
                onClick={() => setShowTimelineModal(false)}
                className="text-slate-400 hover:text-white bg-slate-800/50 p-1.5 rounded-lg border border-slate-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[70vh]">
              <TenderTimelineView
                selectedTender={selectedTender}
                tenders={tenders}
                onTenderSelect={handleTenderSelect}
                onLogAudit={handleLogAudit}
              />
            </div>

            <div className="bg-slate-50 p-4 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setShowTimelineModal(false)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl cursor-pointer"
              >
                Close Timeline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Platform footer */}
      <footer className="bg-slate-900 text-slate-500 text-[10px] font-bold px-6 py-3 border-t border-slate-950 flex flex-col md:flex-row justify-between items-center gap-2 shrink-0 select-none">
        <p>© 2026 AI Tender Assistant. All rights reserved. Encrypted AES-256 Storage Certified.</p>
        <p>Regulatory Compliance: South Africa National SARS SLA Gateway • Version 1.4.0</p>
      </footer>

    </div>
  );
}
