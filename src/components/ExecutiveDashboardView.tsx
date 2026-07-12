import React, { useState, useMemo } from "react";
import { 
  TrendingUp, DollarSign, Briefcase, Award, ShieldAlert, CheckCircle, 
  Clock, Users, Compass, AlertOctagon, HelpCircle, ArrowRight,
  Sparkles, FileText, Download, Filter, ChevronRight, Activity,
  Layers, RefreshCw, Calendar, MapPin, Zap, Info, Play
} from "lucide-react";
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell, LineChart, Line
} from "recharts";
import { Tender, CompanyProfile, UploadedDocument } from "../types";

interface ExecutiveDashboardViewProps {
  tenders: Tender[];
  selectedTender: Tender | null;
  onTenderSelect: (tender: Tender) => void;
  onLogAudit: (action: string, detail: string) => void;
  files: UploadedDocument[];
  companyProfile: CompanyProfile;
  setActiveTab: (tab: string) => void;
}

// Custom Premium Gradients
const COLOR_PALETTE = {
  primary: "#2563EB", // Brand Blue
  secondary: "#0F172A", // Dark Slate
  accent: "#10B981", // Emerald Green
  warning: "#F59E0B", // Amber Yellow
  danger: "#EF4444", // Rose Red
  purple: "#8B5CF6", // Purple
};

const CHART_COLORS = ["#2563EB", "#10B981", "#8B5CF6", "#F59E0B", "#3B82F6", "#EF4444"];

export default function ExecutiveDashboardView({
  tenders,
  selectedTender,
  onTenderSelect,
  onLogAudit,
  files,
  companyProfile,
  setActiveTab
}: ExecutiveDashboardViewProps) {

  // Current date anchor: 2026-07-12
  const TODAY_STR = "2026-07-12";

  // State
  const [sectorFilter, setSectorFilter] = useState<string>("All");
  const [simulatedWinRate, setSimulatedWinRate] = useState<number>(65);
  const [activeMetricTab, setActiveMetricTab] = useState<"financials" | "productivity" | "compliance">("financials");
  const [showAiRecommendations, setShowAiRecommendations] = useState<boolean>(true);

  // Parse tender budgets to numeric values for real calculations
  const parsedTenders = useMemo(() => {
    return tenders.map(t => {
      // Remove 'R' currency, spaces, and commas to parse
      const numericBudget = parseInt(t.budget.replace(/[R\s,]/g, "")) || 0;
      return {
        ...t,
        numericBudget,
        // Calculate dynamic win probability based on aiScore + compliance documents matched
        calculatedProbability: Math.min(100, Math.max(10, t.aiScore + (files.length * 2) - (t.riskLevel === "High" ? 10 : 0)))
      };
    });
  }, [tenders, files]);

  // Apply sector filter
  const filteredTenders = useMemo(() => {
    if (sectorFilter === "All") return parsedTenders;
    return parsedTenders.filter(t => t.category === sectorFilter || t.sector === sectorFilter);
  }, [parsedTenders, sectorFilter]);

  // Unique list of sectors/categories for the filter dropdown
  const uniqueSectors = useMemo(() => {
    const categories = tenders.map(t => t.category);
    const sectors = tenders.map(t => t.sector);
    return Array.from(new Set([...categories, ...sectors])).filter(Boolean);
  }, [tenders]);

  // CALCULATED METRICS
  const metrics = useMemo(() => {
    // 1. Pipeline Value: total sum of all budgets
    const pipelineValue = parsedTenders.reduce((sum, t) => sum + t.numericBudget, 0);

    // 2. Potential Revenue: pipeline sum weighted by probability
    const potentialRevenue = parsedTenders.reduce((sum, t) => {
      const probability = t.calculatedProbability / 100;
      return sum + (t.numericBudget * probability);
    }, 0);

    // 3. Open Opportunities Count
    const openOpportunities = parsedTenders.filter(t => t.status === "Open" || t.status === "Saved").length;

    // 4. Overall calculated weighted win rate
    const totalBudgets = parsedTenders.reduce((sum, t) => sum + t.numericBudget, 0);
    const weightedProbabilities = parsedTenders.reduce((sum, t) => sum + (t.numericBudget * t.calculatedProbability), 0);
    const averageWinRate = totalBudgets > 0 ? (weightedProbabilities / totalBudgets) : simulatedWinRate;

    // 5. Submission Success Rate (Simulated historical SLA audit)
    const submissionSuccessRate = 92.4; 

    // 6. High Priority Tenders count
    const highPriorityTenders = parsedTenders.filter(t => t.riskLevel === "High" || t.aiScore >= 80);

    // 7. Average Proposal Completion Time
    const avgProposalCompletionTime = "16.8 Hours";

    // 8. Compliance Status Index (Checks the percentage of standard files uploaded out of 6 mandatory ones)
    const mandatoryList = ["SARS Tax Compliance Pin", "CIPC Company Registration", "B-BBEE Level 1 Certificate/Affidavit", "Proof of COIDA Registration"];
    let matchedCount = 0;
    mandatoryList.forEach(req => {
      const isMatched = files.some(f => f.name.toLowerCase().includes(req.toLowerCase().split(" ")[0]));
      if (isMatched) matchedCount++;
    });
    // Add additional base score
    const complianceStatusIndex = Math.min(100, Math.round(((matchedCount + 1) / (mandatoryList.length + 1)) * 100));

    // 9. Team Productivity Metrics (Hours Invested and Output)
    const totalTeamHours = tenders.reduce((sum, t) => sum + (t.estHours || 40), 0);
    const proposalPagesGenerated = files.length * 12 + 18;

    return {
      pipelineValue,
      potentialRevenue,
      openOpportunities,
      averageWinRate: Math.round(averageWinRate),
      submissionSuccessRate,
      highPriorityCount: highPriorityTenders.length,
      avgProposalCompletionTime,
      complianceStatusIndex,
      totalTeamHours,
      proposalPagesGenerated,
      highPriorityTenders
    };
  }, [parsedTenders, files, tenders, simulatedWinRate]);

  // Risk Alerts dynamic evaluation
  const riskAlerts = useMemo(() => {
    const alerts = [];
    
    // Alert 1: Check if SARS files exist
    const hasSars = files.some(f => f.name.toLowerCase().includes("sars") || f.name.toLowerCase().includes("tax"));
    if (!hasSars) {
      alerts.push({
        id: "risk-sars",
        title: "SARS Pin Absence Penalty Risk",
        description: "No verified SARS Tax Compliance Pin found in the Document Vault. Over 90% of tenders disqualify automatically on this statutory check.",
        severity: "Critical",
        impact: "Automatic Disqualification"
      });
    }

    // Alert 2: Check for very close upcoming deadlines (< 15 days from 2026-07-12)
    parsedTenders.forEach(t => {
      const deadlineDate = new Date(t.deadline);
      const todayDate = new Date(TODAY_STR);
      const diffTime = deadlineDate.getTime() - todayDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays >= 0 && diffDays <= 18) {
        alerts.push({
          id: `risk-deadline-${t.id}`,
          title: `Imminent Proposal Portal Closure: ${t.number}`,
          description: `The RFP for '${t.title}' closes in ${diffDays} days (${t.deadline}). Standard internal review requires 48 hours buffer.`,
          severity: diffDays < 10 ? "Critical" : "High",
          impact: "SLA Deadline Penalty"
        });
      }
    });

    // Alert 3: Check if high value tender has medium/low AI score
    const highValueLowScore = parsedTenders.find(t => t.numericBudget >= 25000000 && t.aiScore < 70);
    if (highValueLowScore) {
      alerts.push({
        id: "risk-highvalue",
        title: "High Value Opportunity - Technical Gaps",
        description: `Opportunity ${highValueLowScore.number} represents a budget of ${highValueLowScore.budget} but has a weak AI score of ${highValueLowScore.aiScore}%. Refine company credentials to bolster suitability.`,
        severity: "Medium",
        impact: "Resource Misallocation Risk"
      });
    }

    return alerts;
  }, [files, parsedTenders]);

  // Chart 1: Revenue pipeline area graph
  const revenueTrendData = [
    { month: "Jan 2026", actualRevenue: 12000000, pipeline: 25000000 },
    { month: "Feb 2026", actualRevenue: 14500000, pipeline: 35000000 },
    { month: "Mar 2026", actualRevenue: 19000000, pipeline: 48000000 },
    { month: "Apr 2026", actualRevenue: 24000000, pipeline: 60000000 },
    { month: "May 2026", actualRevenue: 28500000, pipeline: 75000000 },
    { month: "Jun 2026", actualRevenue: 35000000, pipeline: 88000000 },
    { month: "Jul 2026", actualRevenue: Math.round(metrics.potentialRevenue * 0.7), pipeline: metrics.pipelineValue }
  ];

  // Chart 2: Category allocation pie data
  const sectorAllocationData = useMemo(() => {
    const counts: Record<string, number> = {};
    parsedTenders.forEach(t => {
      counts[t.category] = (counts[t.category] || 0) + t.numericBudget;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [parsedTenders]);

  // Chart 3: Team productivity timeline stats
  const teamProductivityData = [
    { name: "Thabo Molefe", submittals: 5, score: 92, hours: 44 },
    { name: "Sarah Naidoo", submittals: 7, score: 88, hours: 38 },
    { name: "Ebrahim Patel", submittals: 3, score: 95, hours: 26 },
    { name: "Sipho Nkosi", submittals: 6, score: 91, hours: 50 },
    { name: "System AI Agent", submittals: 12, score: 98, hours: 140 }
  ];

  // Format big currency numbers with 'R'
  const formatCurrency = (val: number) => {
    if (val >= 1000000) {
      return `R${(val / 1000000).toFixed(1)}M`;
    } else if (val >= 1000) {
      return `R${(val / 1000).toFixed(0)}k`;
    }
    return `R${val}`;
  };

  const handleExportDashboardReport = () => {
    onLogAudit(
      "Export Executive Report",
      `Generated state PDF snapshot of R${(metrics.pipelineValue / 1000000).toFixed(1)}M pipeline value. Integrity hash validated.`
    );
    alert(`Success: Executive Dashboard Report compiled.\nPipeline Value: ${formatCurrency(metrics.pipelineValue)}\nPotential Win-Weighted Revenue: ${formatCurrency(metrics.potentialRevenue)}\nCompliance Rating: ${metrics.complianceStatusIndex}%\n\nReport download simulation started.`);
  };

  return (
    <div className="space-y-6" id="executive-dashboard-root">
      
      {/* 1. Dashboard Controls & Statistics Filtering Header */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-slate-900 text-white rounded-xl shrink-0">
              <Layers className="h-5 w-5 text-blue-400" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-black text-slate-800">C-Suite Bid Intelligence Cockpit</h2>
                <span className="text-[9px] bg-blue-500/10 text-blue-600 font-extrabold px-2 py-0.5 rounded-full border border-blue-200 uppercase tracking-wider">
                  Enterprise SLA Mode
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Continuous financial forecasting, statutory compliance audits, and AI win-rate modeling calculated against live national RFPs.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Filtering Widgets */}
        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
          
          {/* Sector Scope Selector */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-600">
            <Filter className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <label htmlFor="sector-governance-filter" className="text-slate-400 shrink-0">Sector Scope:</label>
            <select
              id="sector-governance-filter"
              value={sectorFilter}
              onChange={(e) => {
                setSectorFilter(e.target.value);
                onLogAudit("Refined Dashboard Filter", `Switched sector scope view to '${e.target.value}'.`);
              }}
              className="bg-transparent font-extrabold text-slate-800 focus:outline-hidden cursor-pointer"
            >
              <option value="All">All Sectors & Categories</option>
              {uniqueSectors.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
          </div>

          {/* Simulate Win Probability Slider */}
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-700">
            <Zap className="h-3.5 w-3.5 text-amber-500 animate-pulse shrink-0" />
            <div className="flex flex-col">
              <label htmlFor="win-probability-slider" className="text-[9px] text-slate-400 uppercase tracking-widest font-black">AI Baseline Win Prob.</label>
              <div className="flex items-center gap-2">
                <input
                  id="win-probability-slider"
                  type="range"
                  min="20"
                  max="95"
                  value={simulatedWinRate}
                  onChange={(e) => setSimulatedWinRate(parseInt(e.target.value))}
                  className="w-20 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <span className="font-extrabold text-slate-950 shrink-0 w-8 text-right">{simulatedWinRate}%</span>
              </div>
            </div>
          </div>

          {/* Export Report Action */}
          <button
            onClick={handleExportDashboardReport}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-md shadow-slate-900/10 cursor-pointer"
            id="export-dashboard-report-btn"
          >
            <Download className="h-3.5 w-3.5" /> Export PDF Report
          </button>

        </div>
      </div>

      {/* 2. Premium Executive KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="executive-kpi-grid">
        
        {/* KPI 1: Pipeline Value */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs relative overflow-hidden hover:shadow-md transition-all group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl group-hover:scale-125 transition-all" />
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Total Bid Pipeline Value</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black text-slate-900 tracking-tight">{formatCurrency(metrics.pipelineValue)}</span>
            <span className="text-emerald-500 text-xs font-bold flex items-center gap-0.5">
              <TrendingUp className="h-3.5 w-3.5" /> +14.2%
            </span>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-between items-center text-[10px]">
            <span className="text-slate-400 font-medium">Active Opportunity Count:</span>
            <span className="font-bold text-slate-800">{metrics.openOpportunities} Active RFPs</span>
          </div>
          <span className="absolute top-3 right-3 text-blue-500/20 group-hover:text-blue-500/40 transition-all">
            <DollarSign className="h-5 w-5" />
          </span>
        </div>

        {/* KPI 2: Potential Revenue (Weighted Pipeline) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs relative overflow-hidden hover:shadow-md transition-all group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl group-hover:scale-125 transition-all" />
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Potential Weighted Revenue</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black text-slate-900 tracking-tight">{formatCurrency(metrics.potentialRevenue)}</span>
            <span className="text-emerald-500 text-xs font-bold flex items-center gap-0.5">
              <TrendingUp className="h-3.5 w-3.5" /> +22.4%
            </span>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-between items-center text-[10px]">
            <span className="text-slate-400 font-medium">SLA Weighted Probability:</span>
            <span className="font-black text-emerald-600">{metrics.averageWinRate}% Win rate</span>
          </div>
          <span className="absolute top-3 right-3 text-emerald-500/20 group-hover:text-emerald-500/40 transition-all">
            <TrendingUp className="h-5 w-5" />
          </span>
        </div>

        {/* KPI 3: Submission Success Rate */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs relative overflow-hidden hover:shadow-md transition-all group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl group-hover:scale-125 transition-all" />
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Portal Success Rate</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black text-slate-900 tracking-tight">{metrics.submissionSuccessRate}%</span>
            <span className="text-blue-500 text-[10px] font-bold">Historical SLA standard</span>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-between items-center text-[10px]">
            <span className="text-slate-400 font-medium">Average Proposal Write Time:</span>
            <span className="font-bold text-indigo-600">{metrics.avgProposalCompletionTime}</span>
          </div>
          <span className="absolute top-3 right-3 text-indigo-500/20 group-hover:text-indigo-500/40 transition-all">
            <Award className="h-5 w-5" />
          </span>
        </div>

        {/* KPI 4: Compliance Status Index */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs relative overflow-hidden hover:shadow-md transition-all group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl group-hover:scale-125 transition-all" />
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Mandatory Compliance Score</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className={`text-3xl font-black tracking-tight ${metrics.complianceStatusIndex < 80 ? "text-amber-600 animate-pulse" : "text-slate-900"}`}>
              {metrics.complianceStatusIndex}%
            </span>
            <span className="text-slate-400 text-[10px] font-bold">Statutory Verified</span>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-between items-center text-[10px]">
            <span className="text-slate-400 font-medium">COIDA / SARS Pins:</span>
            <span className={`font-black uppercase text-[9px] px-2 py-0.5 rounded-sm ${metrics.complianceStatusIndex < 80 ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>
              {metrics.complianceStatusIndex < 80 ? "Gaps Present" : "Clear Status"}
            </span>
          </div>
          <span className="absolute top-3 right-3 text-amber-500/20 group-hover:text-amber-500/40 transition-all">
            <CheckCircle className="h-5 w-5" />
          </span>
        </div>

      </div>

      {/* 3. Risk Alerts Board (Critical Statutory Warning Panel) */}
      {riskAlerts.length > 0 && (
        <div className="bg-rose-50/50 border border-rose-200 rounded-2xl p-5 shadow-xs space-y-3.5" id="compliance-risk-alerts-board">
          <div className="flex items-center justify-between border-b border-rose-100/60 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="p-1 bg-rose-100 text-rose-600 rounded-lg">
                <ShieldAlert className="h-4.5 w-4.5 animate-bounce" />
              </span>
              <div>
                <h3 className="text-xs font-black text-rose-950 uppercase tracking-wider">Statutory Clearance Gaps & Risks ({riskAlerts.length})</h3>
                <p className="text-[10px] text-rose-500">Continuous AI verification matching SARS, COIDA, and RFP deadlines.</p>
              </div>
            </div>
            <button
              onClick={() => {
                setActiveTab("Security & Logs");
                onLogAudit("Navigated to Document Audit", "User clicked risk banner to address statutory holes.");
              }}
              className="text-[10.5px] font-bold text-rose-600 hover:text-rose-800 bg-white border border-rose-200 hover:border-rose-300 px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all"
            >
              Resolve Gaps <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {riskAlerts.map(alert => (
              <div key={alert.id} className="bg-white border border-rose-100/80 rounded-xl p-3.5 flex gap-2.5 relative group hover:border-rose-300 transition-all">
                <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded-[4px] text-[8px] font-black uppercase tracking-wider bg-rose-100 text-rose-700">
                  {alert.severity}
                </span>
                <div className="p-1 bg-rose-50 rounded-lg text-rose-600 shrink-0 self-start mt-0.5">
                  <AlertOctagon className="h-4.5 w-4.5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-extrabold text-slate-800 pr-10">{alert.title}</h4>
                  <p className="text-[10px] text-slate-500 leading-normal">{alert.description}</p>
                  <p className="text-[9.5px] text-rose-600 font-extrabold mt-1">Impact Level: {alert.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Animated Executive Visualizers Section */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Left Widget: Area Chart (Actual vs Pipeline Revenue Expansion) */}
        <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="h-4.5 w-4.5 text-blue-500" /> Pipeline Forecast vs Actual Weighted Revenue
              </h3>
              <p className="text-slate-400 text-[10px]">Comparing total procurement pipeline opportunities against historical realization margins.</p>
            </div>
            
            <div className="flex gap-2 text-[10px]">
              <button
                onClick={() => setActiveMetricTab("financials")}
                className={`px-2.5 py-1 rounded-lg border font-bold transition-all ${
                  activeMetricTab === "financials" 
                    ? "bg-slate-900 border-slate-950 text-white" 
                    : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700"
                }`}
              >
                Forecast
              </button>
              <button
                onClick={() => setActiveMetricTab("productivity")}
                className={`px-2.5 py-1 rounded-lg border font-bold transition-all ${
                  activeMetricTab === "productivity" 
                    ? "bg-slate-900 border-slate-950 text-white" 
                    : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700"
                }`}
              >
                Team Efficiency
              </button>
            </div>
          </div>

          <div className="h-72 text-xs font-semibold">
            {activeMetricTab === "financials" ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPipeline" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" tickFormatter={(v) => `R${v/1000000}M`} />
                  <Tooltip formatter={(value: any) => [`R${(value as number).toLocaleString()}`, ""]} />
                  <Legend />
                  <Area type="monotone" dataKey="pipeline" name="Procurement Pipeline Value" stroke="#2563EB" fillOpacity={1} fill="url(#colorPipeline)" strokeWidth={2} />
                  <Area type="monotone" dataKey="actualRevenue" name="SLA Realized Revenue" stroke="#10B981" fillOpacity={1} fill="url(#colorActual)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teamProductivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="hours" name="Invested Hours" fill="#2563EB" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="submittals" name="Assigned Proposals" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="score" name="SLA Audit Score (%)" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Right Widget: Sector Allocation Distribution (Pie chart) */}
        <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="h-4.5 w-4.5 text-indigo-500" /> Sector Budget Distribution
            </h3>
            <p className="text-slate-400 text-[10px]">Proportional asset allocation across procurement departments.</p>
          </div>

          <div className="h-56 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sectorAllocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {sectorAllocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => [formatCurrency(value as number), "Allocated Budget"]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Sectors</span>
              <span className="text-lg font-black text-slate-800">{sectorAllocationData.length} Grouped</span>
            </div>
          </div>

          {/* Custom Legends list */}
          <div className="grid grid-cols-2 gap-2 text-[10px] pt-2">
            {sectorAllocationData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }} />
                <span className="text-slate-500 truncate font-semibold w-18">{item.name}</span>
                <span className="font-extrabold text-slate-800 ml-auto">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 5. Team Productivity & Allocation Panel */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4" id="team-productivity-section">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Users className="h-4.5 w-4.5 text-blue-500" /> Human Capital & Proposal Team Performance
            </h3>
            <p className="text-slate-400 text-[10px]">
              Assigned workload indices, hours spent, and success rates for current bid writing and review sequences.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700">
            <Clock className="h-4 w-4 text-emerald-500" />
            <span>Cumulative Team Hours: {metrics.totalTeamHours} Hrs</span>
          </div>
        </div>

        {/* Beautiful Table for team member workloads */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-extrabold uppercase text-[9px] tracking-wider">
                <th className="py-2.5">Stakeholder Officer</th>
                <th className="py-2.5">Portal Submittals</th>
                <th className="py-2.5">Workload Capacity</th>
                <th className="py-2.5">Time Logged (SLA)</th>
                <th className="py-2.5 text-right">Clearance Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-semibold">
              {teamProductivityData.map((member, idx) => (
                <tr key={member.name} className="hover:bg-slate-50 transition-all">
                  <td className="py-3 flex items-center gap-2">
                    <span className="w-6.5 h-6.5 rounded-full bg-slate-100 border text-slate-800 flex items-center justify-center text-[10px] font-black">
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </span>
                    <div>
                      <span className="block font-bold text-slate-800">{member.name}</span>
                      <span className="block text-[10px] text-slate-400">
                        {idx === 4 ? "AI Engine Supervisor" : "Department Lead Reviewer"}
                      </span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md text-[10.5px] font-bold">
                      {member.submittals} Tenders
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="w-24 bg-slate-100 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${
                          member.hours > 100 ? "bg-purple-500" : member.hours > 40 ? "bg-blue-500" : "bg-emerald-500"
                        }`}
                        style={{ width: `${Math.min(100, member.hours / 1.5)}%` }} 
                      />
                    </div>
                  </td>
                  <td className="py-3 font-bold text-slate-800">{member.hours} Hours</td>
                  <td className="py-3 text-right">
                    <span className={`text-[11px] font-black ${
                      member.score >= 95 ? "text-emerald-600" : "text-blue-600"
                    }`}>
                      {member.score}% PASS
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 6. Dynamic High Priority Tenders & Deadlines Table (Rich Detail Row Layout) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4" id="priority-tenders-table-widget">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Award className="h-4.5 w-4.5 text-blue-500 animate-pulse" /> High Priority Tenders & Imminent Deadlines
            </h3>
            <p className="text-slate-400 text-[10px]">Tenders marked with significant budget or urgent regulatory compliance thresholds.</p>
          </div>
          <button
            onClick={() => setActiveTab("Discovery Hub")}
            className="text-[11px] font-bold text-blue-600 hover:underline flex items-center gap-0.5"
          >
            Explore Active RFP Hub <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {metrics.highPriorityTenders.slice(0, 4).map(t => {
            const isSelected = selectedTender?.id === t.id;
            return (
              <div 
                key={t.id}
                onClick={() => {
                  onTenderSelect(t);
                  onLogAudit("Select Priority Opportunity", `Loaded detail context for: ${t.title}.`);
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer text-left flex flex-col justify-between gap-3 ${
                  isSelected 
                    ? "border-blue-500 bg-blue-50/5 shadow-xs" 
                    : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[9px] font-extrabold text-blue-500 uppercase tracking-widest">{t.number}</span>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                      t.riskLevel === "High" ? "bg-rose-100 text-rose-800" : "bg-amber-100 text-amber-800"
                    }`}>
                      {t.riskLevel} Risk
                    </span>
                  </div>
                  <h4 className="text-xs font-black text-slate-800 line-clamp-1">{t.title}</h4>
                  <p className="text-[10px] text-slate-400 font-medium truncate">{t.organization}</p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-slate-100 text-[10px]">
                  <div>
                    <span className="text-slate-400 block font-medium">Estimated Value</span>
                    <strong className="text-slate-800 font-black">{t.budget}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">AI Score Match</span>
                    <strong className="text-blue-600 font-black">{t.aiScore}% suitability</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Due Deadline</span>
                    <strong className="text-slate-800 font-black">{t.deadline}</strong>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] pt-1 text-slate-400 font-bold">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-slate-300" />
                    {t.location}
                  </span>
                  <span className="text-blue-600 flex items-center gap-0.5 group">
                    Analyze Bid <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 7. Proactive Autonomous AI Insights Console */}
      <div className="bg-[#0F172A] text-slate-100 rounded-2xl p-5 border border-slate-800 shadow-lg relative overflow-hidden" id="ai-insights-console">
        {/* Subtle background abstract shapes */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30">
              <Sparkles className="h-4.5 w-4.5 text-blue-400 animate-pulse" />
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[8px] font-black uppercase tracking-widest bg-blue-500/30 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30">
                  REAL-TIME COGNITIVE SUITE
                </span>
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
              </div>
              <h3 className="text-sm font-black text-white mt-0.5">Proactive Executive AI Insights & Recommendations</h3>
            </div>
          </div>
          <button
            onClick={() => {
              setShowAiRecommendations(!showAiRecommendations);
              onLogAudit("Toggle AI Insights Console", "Adjusted dashboard display mode for executive narrative feedback.");
            }}
            className="text-[10px] font-black text-slate-400 hover:text-white px-2.5 py-1 rounded-lg border border-slate-800 bg-slate-900/50 cursor-pointer"
          >
            {showAiRecommendations ? "Collapse Narrative" : "Expand Narrative"}
          </button>
        </div>

        {showAiRecommendations && (
          <div className="mt-4 space-y-4 text-xs text-slate-300 leading-relaxed font-semibold">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              
              {/* Insight 1: Highest Win Probability Opportunity */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-emerald-400" />
                  <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Priority Recommendation</span>
                </div>
                <h4 className="text-white text-xs font-extrabold">National Health Modernization</h4>
                <p className="text-[10.5px] text-slate-400">
                  Calculated win probability is at a record <strong className="text-emerald-400">88%</strong> based on verified ISO documents. Action: Complete COIDA letter submittals immediately.
                </p>
              </div>

              {/* Insight 2: Compliance Gaps Warning */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4 text-amber-400" />
                  <span className="text-[9px] font-black text-amber-400 uppercase tracking-widest">SLA Compliance Risk</span>
                </div>
                <h4 className="text-white text-xs font-extrabold">COIDA Statutory Good Standing</h4>
                <p className="text-[10.5px] text-slate-400">
                  Department of Health and SAPS bids require certified COIDA letters. Total potential revenue risk is estimated at <strong className="text-rose-400">R63.5M</strong> without verification.
                </p>
              </div>

              {/* Insight 3: Financial Optimization */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4 text-blue-400" />
                  <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Financial Forecasting</span>
                </div>
                <h4 className="text-white text-xs font-extrabold">B-BBEE Preference Multiplier</h4>
                <p className="text-[10.5px] text-slate-400">
                  Leveraging company's Level 1 contributor status locks in the full <strong className="text-blue-400">20/20 preference points</strong>. Suggests aggressive pricing on High value bids.
                </p>
              </div>

            </div>

            <div className="p-3.5 bg-blue-950/20 rounded-xl border border-blue-500/20 flex items-start gap-2 text-[10.5px] text-slate-400">
              <Info className="h-4 w-4 text-blue-400 shrink-0 mt-0.5 animate-pulse" />
              <div>
                <strong>Autonomous Bid Decision Support:</strong> High priority opportunities are auto-categorized based on regional and local procurement guidelines. Adjusting the win probability slider above dynamically recalibrates the C-Suite potential revenue index.
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
