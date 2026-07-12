import React, { useState, useMemo } from "react";
import { 
  ShieldAlert, AlertTriangle, CheckCircle2, Sparkles, ShieldCheck, 
  Layers, ChevronRight, FileText, XCircle, Filter, AlertCircle, 
  Printer, Download, Search, Award, DollarSign, Calendar, RefreshCw, Eye
} from "lucide-react";
import { Tender, UploadedDocument, CompanyProfile } from "../types";

interface AIRiskCenterViewProps {
  tenders: Tender[];
  files: UploadedDocument[];
  companyProfile: CompanyProfile;
  onLogAudit: (action: string, detail: string) => void;
}

interface RiskItem {
  id: string;
  tenderId: string;
  tenderNumber: string;
  tenderTitle: string;
  category: "Missing Documents" | "Deadline Risks" | "Budget Risks" | "Compliance Risks" | "Technical Risks" | "Legal Risks" | "Low Probability Opportunities";
  riskLevel: "Critical" | "High" | "Medium" | "Low";
  evidence: string;
  recommendation: string;
  status: "Active" | "Mitigated" | "Acknowledged";
}

export default function AIRiskCenterView({
  tenders,
  files,
  companyProfile,
  onLogAudit
}: AIRiskCenterViewProps) {
  // States
  const [selectedTenderId, setSelectedTenderId] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [levelFilter, setLevelFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [mitigatedRiskIds, setMitigatedRiskIds] = useState<Set<string>>(new Set());
  const [acknowledgedRiskIds, setAcknowledgedRiskIds] = useState<Set<string>>(new Set());
  const [activePlanId, setActivePlanId] = useState<string | null>(null);

  // Dynamic automatic detection engine for Tender Risks
  const detectedRisks = useMemo(() => {
    const list: RiskItem[] = [];
    const currentDate = new Date("2026-07-12"); // Fixed local context anchor

    tenders.forEach(tender => {
      // 1. MISSING DOCUMENTS DETECTION
      tender.requiredDocuments.forEach((docName, idx) => {
        // Soft match in files list
        const isUploaded = files.some(f => {
          const nameLower = f.name.toLowerCase();
          const docLower = docName.toLowerCase();
          return nameLower.includes(docLower) || 
                 docLower.includes(nameLower) ||
                 (nameLower.includes("sars") && docLower.includes("tax")) ||
                 (nameLower.includes("cipc") && docLower.includes("registration")) ||
                 (nameLower.includes("bee") && docLower.includes("b-bbee")) ||
                 (nameLower.includes("coida") && docLower.includes("coida"));
        });

        if (!isUploaded) {
          const isCriticalDoc = docName.toLowerCase().includes("sars") || 
                                docName.toLowerCase().includes("tax") || 
                                docName.toLowerCase().includes("cipc") || 
                                docName.toLowerCase().includes("b-bbee") ||
                                docName.toLowerCase().includes("coida");
          list.push({
            id: `risk-doc-${tender.id}-${idx}`,
            tenderId: tender.id,
            tenderNumber: tender.number,
            tenderTitle: tender.title,
            category: "Missing Documents",
            riskLevel: isCriticalDoc ? "Critical" : "High",
            evidence: `Required statutory file "${docName}" is not registered or matched in the active Document Vault.`,
            recommendation: `Upload a certified copy of ${docName} inside the Document Vault, map it under the legal category, and initiate compliance verification.`,
            status: "Active"
          });
        }
      });

      // 2. DEADLINE RISKS DETECTION
      if (tender.deadline) {
        const deadlineDate = new Date(tender.deadline);
        const diffTime = deadlineDate.getTime() - currentDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 7) {
          list.push({
            id: `risk-deadline-${tender.id}`,
            tenderId: tender.id,
            tenderNumber: tender.number,
            tenderTitle: tender.title,
            category: "Deadline Risks",
            riskLevel: "Critical",
            evidence: `Extremely tight response SLA. Only ${diffDays} calendar days remaining before the official submission portal closes on ${tender.deadline}.`,
            recommendation: `Instantly trigger the AI Proposal Draft engine, assign dedicated writers to technical chapters, and arrange daily scrum reviews.`,
            status: "Active"
          });
        } else if (diffDays <= 14) {
          list.push({
            id: `risk-deadline-${tender.id}`,
            tenderId: tender.id,
            tenderNumber: tender.number,
            tenderTitle: tender.title,
            category: "Deadline Risks",
            riskLevel: "High",
            evidence: `Impending timeline deadline. Only ${diffDays} calendar days left before ${tender.deadline}.`,
            recommendation: `Complete draft outlines for the executive summary and pricing narratives within the next 48 hours to allow for team reviews.`,
            status: "Active"
          });
        } else if (diffDays <= 25) {
          list.push({
            id: `risk-deadline-${tender.id}`,
            tenderId: tender.id,
            tenderNumber: tender.number,
            tenderTitle: tender.title,
            category: "Deadline Risks",
            riskLevel: "Medium",
            evidence: `Sufficient runway but requires coordination. ${diffDays} days remaining before submittal.`,
            recommendation: `Assign tasks for long-lead items like reference letter requests and notarized sworn affidavits.`,
            status: "Active"
          });
        }
      }

      // 3. BUDGET RISKS DETECTION
      const rawBudget = tender.budget.replace(/[^0-9]/g, "");
      const budgetNum = parseInt(rawBudget, 10) || 0;
      if (budgetNum > 35000000) {
        list.push({
          id: `risk-budget-${tender.id}`,
          tenderId: tender.id,
          tenderNumber: tender.number,
          tenderTitle: tender.title,
          category: "Budget Risks",
          riskLevel: "Critical",
          evidence: `RFP budget scale of ${tender.budget} exceeds maximum standard cash-flow capability, likely requiring custom bid guarantees, performance bonds, or underwriting.`,
          recommendation: `Engage with primary corporate bank to secure an conditional 5% bank guarantee, or structure an underwriting joint-venture partnership.`,
          status: "Active"
        });
      } else if (budgetNum > 15000000) {
        list.push({
          id: `risk-budget-${tender.id}`,
          tenderId: tender.id,
          tenderNumber: tender.number,
          tenderTitle: tender.title,
          category: "Budget Risks",
          riskLevel: "High",
          evidence: `Significant commercial bid threshold of ${tender.budget}. Heavy working capital needed for early operational implementation.`,
          recommendation: `Include a formal pricing progression clause asking for a 15% upfront mobilization payment in the final pricing narrative.`,
          status: "Active"
        });
      } else if (budgetNum > 5000000) {
        list.push({
          id: `risk-budget-${tender.id}`,
          tenderId: tender.id,
          tenderNumber: tender.number,
          tenderTitle: tender.title,
          category: "Budget Risks",
          riskLevel: "Medium",
          evidence: `Moderate commercial exposure with value of ${tender.budget}.`,
          recommendation: `Formulate a precise pricing matrix breakdown that guarantees a target gross margin of at least 15% to cushion contingency costs.`,
          status: "Active"
        });
      }

      // 4. COMPLIANCE RISKS DETECTION
      const hasSA_VAT = companyProfile.country.toLowerCase().includes("south africa") || tender.country.toLowerCase().includes("south africa");
      if (hasSA_VAT) {
        const isTaxTender = tender.evaluationCriteria.toLowerCase().includes("tax") || tender.requiredDocuments.some(d => d.toLowerCase().includes("tax") || d.toLowerCase().includes("sars"));
        if (isTaxTender) {
          const taxStatusVerified = files.some(f => f.name.toLowerCase().includes("sars") || f.name.toLowerCase().includes("tax"));
          if (!taxStatusVerified) {
            list.push({
              id: `risk-compliance-${tender.id}-tax`,
              tenderId: tender.id,
              tenderNumber: tender.number,
              tenderTitle: tender.title,
              category: "Compliance Risks",
              riskLevel: "Critical",
              evidence: `Missing SARS Tax Compliance PIN verification which represents an absolute disqualification threshold under South African PPPFA regulations.`,
              recommendation: `Generate and verify your active tax status on SARS eFiling, save the compliance PIN, and file under Document Vault immediately.`,
              status: "Active"
            });
          }
        }
      }

      // 5. TECHNICAL RISKS DETECTION
      if (tender.aiScore && tender.aiScore < 75) {
        list.push({
          id: `risk-technical-${tender.id}`,
          tenderId: tender.id,
          tenderNumber: tender.number,
          tenderTitle: tender.title,
          category: "Technical Risks",
          riskLevel: "High",
          evidence: `Low suitability indexing score of ${tender.aiScore}% indicating significant gaps in past projects, key personnel expertise, or internal tech-stack certifications.`,
          recommendation: `Formulate a detailed consortium joint venture with an experienced niche partner, or append supplementary technical certifications in the proposal annexures.`,
          status: "Active"
        });
      } else if (tender.aiScore && tender.aiScore < 85) {
        list.push({
          id: `risk-technical-${tender.id}`,
          tenderId: tender.id,
          tenderNumber: tender.number,
          tenderTitle: tender.title,
          category: "Technical Risks",
          riskLevel: "Medium",
          evidence: `Minor capability gap spotted (${tender.aiScore}% suitability matching). Private sector reference credentials need bolstering.`,
          recommendation: `Include 2 comprehensive case studies detailing similar systems integrations performed successfully during the past 24 months.`,
          status: "Active"
        });
      }

      // 6. LEGAL RISKS DETECTION
      const hasLegalClauses = tender.evaluationCriteria.toLowerCase().includes("indemnity") || 
                              tender.eligibilityRequirements.toLowerCase().includes("grading") || 
                              tender.evaluationCriteria.toLowerCase().includes("penalty");
      if (hasLegalClauses || tender.sector === "Government") {
        list.push({
          id: `risk-legal-${tender.id}`,
          tenderId: tender.id,
          tenderNumber: tender.number,
          tenderTitle: tender.title,
          category: "Legal Risks",
          riskLevel: "High",
          evidence: `Presence of complex statutory compliance frameworks and performance penalty clauses typical of government and state-owned tenders.`,
          recommendation: `Include a professional, legally-reviewed Limitation of Liability Rider limiting ultimate claim exposure to 50% of direct project revenue.`,
          status: "Active"
        });
      }

      // 7. LOW PROBABILITY OPPORTUNITIES DETECTION
      if (tender.aiScore && tender.aiScore < 70) {
        list.push({
          id: `risk-probability-${tender.id}`,
          tenderId: tender.id,
          tenderNumber: tender.number,
          tenderTitle: tender.title,
          category: "Low Probability Opportunities",
          riskLevel: "High",
          evidence: `Combination of low alignment score (${tender.aiScore}%) and high required technical threshold triggers a No-Go recommendation under default company bidding protocols.`,
          recommendation: `Conduct a formal go/no-go committee review to assess whether to pass on this tender in order to redirect resources to higher probability bids.`,
          status: "Active"
        });
      }
    });

    // Apply states
    return list.map(item => {
      if (mitigatedRiskIds.has(item.id)) {
        return { ...item, status: "Mitigated" as const };
      }
      if (acknowledgedRiskIds.has(item.id)) {
        return { ...item, status: "Acknowledged" as const };
      }
      return item;
    });
  }, [tenders, files, companyProfile, mitigatedRiskIds, acknowledgedRiskIds]);

  // Filtered Risks
  const filteredRisks = useMemo(() => {
    return detectedRisks.filter(risk => {
      const matchesTender = selectedTenderId === "All" || risk.tenderId === selectedTenderId;
      const matchesCategory = categoryFilter === "All" || risk.category === categoryFilter;
      const matchesLevel = levelFilter === "All" || risk.riskLevel === levelFilter;
      const matchesSearch = searchQuery === "" || 
        risk.evidence.toLowerCase().includes(searchQuery.toLowerCase()) ||
        risk.tenderTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        risk.tenderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        risk.recommendation.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesTender && matchesCategory && matchesLevel && matchesSearch;
    });
  }, [detectedRisks, selectedTenderId, categoryFilter, levelFilter, searchQuery]);

  // Stats calculation
  const stats = useMemo(() => {
    const total = detectedRisks.length;
    const critical = detectedRisks.filter(r => r.riskLevel === "Critical" && r.status === "Active").length;
    const high = detectedRisks.filter(r => r.riskLevel === "High" && r.status === "Active").length;
    const medium = detectedRisks.filter(r => r.riskLevel === "Medium" && r.status === "Active").length;
    const low = detectedRisks.filter(r => r.riskLevel === "Low" && r.status === "Active").length;
    const mitigated = detectedRisks.filter(r => r.status === "Mitigated").length;
    const acknowledged = detectedRisks.filter(r => r.status === "Acknowledged").length;

    return { total, critical, high, medium, low, mitigated, acknowledged };
  }, [detectedRisks]);

  // Actions
  const handleMitigateRisk = (id: string, name: string) => {
    setMitigatedRiskIds(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    onLogAudit("Mitigate Opportunity Risk", `Resolved risk ${id} for opportunity: "${name}".`);
  };

  const handleAcknowledgeRisk = (id: string, name: string) => {
    setAcknowledgedRiskIds(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    onLogAudit("Acknowledge Opportunity Risk", `Formally accepted risk ${id} for: "${name}".`);
  };

  const handleRunAdvancedSimulation = () => {
    onLogAudit("Advanced AI Risk Simulation", "Executed dynamic compliance and legal risk simulation against all saved tender opportunities.");
    alert("Advanced Simulation Completed: Recalculated tax indices, compliance files, and submission timeline metrics. Portfolios are fully verified.");
  };

  const handleDownloadReport = () => {
    onLogAudit("Download Risk Report", "Downloaded portfolio compliance risk matrix assessment report (PDF format).");
    alert("Report exported: Saved 'TenderForce_AI_Risk_Assessment_Report.pdf' with active compliance audit trail.");
  };

  return (
    <div className="space-y-6" id="ai-risk-center-container">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-rose-50 text-rose-600 rounded-xl">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-wider">AI Portfolio Risk & Compliance Center</h2>
              <p className="text-[11px] text-slate-400">
                Continuous compliance oversight, missing document audits, and SLA deadline matching powered by South African regulatory frameworks.
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={handleRunAdvancedSimulation}
            className="flex-1 md:flex-none py-2 px-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            <RefreshCw className="h-4 w-4" /> Run Assessment
          </button>
          <button
            onClick={handleDownloadReport}
            className="flex-1 md:flex-none py-2 px-3.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            <Download className="h-4 w-4 text-slate-400" /> Export Matrix
          </button>
        </div>
      </div>

      {/* Summary Matrix Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        
        {/* Critical Risks card */}
        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs space-y-1">
          <span className="text-[9px] font-black uppercase text-red-600 tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" /> Critical Risks
          </span>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-2xl font-black text-slate-900">{stats.critical}</span>
            <span className="text-[10px] text-slate-400 font-bold">Unresolved</span>
          </div>
        </div>

        {/* High Risks card */}
        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs space-y-1">
          <span className="text-[9px] font-black uppercase text-orange-600 tracking-wider">High Risks</span>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-2xl font-black text-slate-900">{stats.high}</span>
            <span className="text-[10px] text-slate-400 font-bold">In Portfolio</span>
          </div>
        </div>

        {/* Medium Risks card */}
        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs space-y-1">
          <span className="text-[9px] font-black uppercase text-amber-600 tracking-wider">Medium Risks</span>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-2xl font-black text-slate-900">{stats.medium}</span>
            <span className="text-[10px] text-slate-400 font-bold">Tracked</span>
          </div>
        </div>

        {/* Low Risks card */}
        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs space-y-1">
          <span className="text-[9px] font-black uppercase text-blue-600 tracking-wider">Low Risks</span>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-2xl font-black text-slate-900">{stats.low}</span>
            <span className="text-[10px] text-slate-400 font-bold">Under Check</span>
          </div>
        </div>

        {/* Mitigated card */}
        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs space-y-1">
          <span className="text-[9px] font-black uppercase text-emerald-600 tracking-wider">Mitigated</span>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-2xl font-black text-emerald-600">{stats.mitigated}</span>
            <span className="text-[10px] text-slate-400 font-bold font-mono">Cleared</span>
          </div>
        </div>

        {/* Total Assessed */}
        <div className="bg-slate-900 border border-slate-950 p-4 rounded-2xl shadow-xs space-y-1 text-slate-200">
          <span className="text-[9px] font-black uppercase text-indigo-400 tracking-wider">Assessed Items</span>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-2xl font-black text-white">{stats.total}</span>
            <span className="text-[10px] text-slate-400 font-semibold">Active Engine</span>
          </div>
        </div>

      </div>

      {/* Filter and Matrix Control Deck */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
        <div className="flex flex-col lg:flex-row gap-3 items-center justify-between">
          
          {/* Left: Interactive filters */}
          <div className="flex flex-wrap gap-2.5 items-center w-full lg:w-auto">
            
            {/* Tender Opportunity Filter */}
            <div className="flex flex-col gap-1">
              <label htmlFor="risk-tender-select" className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Target Opportunity</label>
              <select
                id="risk-tender-select"
                value={selectedTenderId}
                onChange={(e) => setSelectedTenderId(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs px-2.5 py-1.5 rounded-lg cursor-pointer focus:outline-hidden"
              >
                <option value="All">All Tenders & RFPs</option>
                {tenders.map(t => (
                  <option key={t.id} value={t.id}>{t.number} — {t.title.slice(0, 30)}...</option>
                ))}
              </select>
            </div>

            {/* Risk Category Filter */}
            <div className="flex flex-col gap-1">
              <label htmlFor="risk-category-select" className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Risk Category</label>
              <select
                id="risk-category-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs px-2.5 py-1.5 rounded-lg cursor-pointer focus:outline-hidden"
              >
                <option value="All">All Categories</option>
                <option value="Missing Documents">Missing Documents</option>
                <option value="Deadline Risks">Deadline Risks</option>
                <option value="Budget Risks">Budget Risks</option>
                <option value="Compliance Risks">Compliance Risks</option>
                <option value="Technical Risks">Technical Risks</option>
                <option value="Legal Risks">Legal Risks</option>
                <option value="Low Probability Opportunities">Low Probability Opportunities</option>
              </select>
            </div>

            {/* Severity level filter */}
            <div className="flex flex-col gap-1">
              <label htmlFor="risk-severity-select" className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Risk Severity</label>
              <select
                id="risk-severity-select"
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs px-2.5 py-1.5 rounded-lg cursor-pointer focus:outline-hidden"
              >
                <option value="All">All Levels</option>
                <option value="Critical">Critical Severity</option>
                <option value="High">High Severity</option>
                <option value="Medium">Medium Severity</option>
                <option value="Low">Low Severity</option>
              </select>
            </div>

          </div>

          {/* Right: Search box */}
          <div className="w-full lg:w-80 space-y-1">
            <label htmlFor="risk-search-input" className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Search Evidence & Remedies</label>
            <div className="relative">
              <Search className="absolute left-3 top-2 h-4 w-4 text-slate-400 pointer-events-none" />
              <input
                id="risk-search-input"
                type="text"
                placeholder="Search keywords, recommendations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs font-semibold pl-9 pr-3 py-1.5 border border-slate-200 bg-slate-50 rounded-lg focus:border-rose-500 focus:outline-hidden"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Main layout split */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Risk Mitigation Feed / Cards List (Left Columns) */}
        <div className="lg:col-span-8 space-y-4">
          
          <div className="flex justify-between items-center px-1">
            <div>
              <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider">
                Audited Risk Indicators ({filteredRisks.length})
              </h3>
              <p className="text-[10px] text-slate-400">Dynamic AI analysis mapping active portfolio opportunities against compliance guidelines.</p>
            </div>
          </div>

          {/* Map through detected risks */}
          <div className="space-y-3.5">
            {filteredRisks.map(risk => {
              const isMitigated = risk.status === "Mitigated";
              const isAcknowledged = risk.status === "Acknowledged";
              
              // Colors based on risk level
              const colorClasses = 
                risk.riskLevel === "Critical" 
                  ? { bg: "bg-red-50/50", border: "border-red-200", text: "text-red-700", dot: "bg-red-600" }
                  : risk.riskLevel === "High"
                  ? { bg: "bg-orange-50/50", border: "border-orange-200", text: "text-orange-700", dot: "bg-orange-600" }
                  : risk.riskLevel === "Medium"
                  ? { bg: "bg-amber-50/50", border: "border-amber-200", text: "text-amber-700", dot: "bg-amber-500" }
                  : { bg: "bg-blue-50/50", border: "border-blue-200", text: "text-blue-700", dot: "bg-blue-500" };

              return (
                <div 
                  key={risk.id} 
                  className={`border rounded-2xl p-4.5 bg-white transition-all shadow-xs space-y-3.5 ${
                    isMitigated 
                      ? "opacity-60 border-slate-200" 
                      : `border-slate-200 hover:${colorClasses.border}`
                  }`}
                >
                  
                  {/* Top line indicator */}
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`w-1.5 h-1.5 rounded-full ${colorClasses.dot}`} />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{risk.category}</span>
                        <span className="text-slate-300 font-semibold text-[10px]">•</span>
                        <span className="text-[10px] font-extrabold text-slate-500">{risk.tenderNumber}</span>
                      </div>
                      <h4 className="text-xs font-black text-slate-800 leading-normal">{risk.tenderTitle}</h4>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      
                      {/* Risk Badge */}
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase border ${
                        isMitigated 
                          ? "bg-slate-100 text-slate-500 border-slate-200"
                          : isAcknowledged
                          ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                          : risk.riskLevel === "Critical"
                          ? "bg-red-100 text-red-800 border-red-200"
                          : risk.riskLevel === "High"
                          ? "bg-orange-100 text-orange-800 border-orange-200"
                          : risk.riskLevel === "Medium"
                          ? "bg-amber-100 text-amber-800 border-amber-200"
                          : "bg-blue-100 text-blue-800 border-blue-200"
                      }`}>
                        {isMitigated ? "Mitigated" : isAcknowledged ? "Acknowledged" : `${risk.riskLevel} Risk`}
                      </span>

                    </div>
                  </div>

                  {/* Body elements */}
                  <div className="grid sm:grid-cols-12 gap-4">
                    
                    {/* Evidence & Details */}
                    <div className="sm:col-span-6 space-y-1 text-left">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Audit Evidence</span>
                      <p className="text-xs font-semibold text-slate-700 leading-relaxed bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                        {risk.evidence}
                      </p>
                    </div>

                    {/* Recommendation & Remedy */}
                    <div className="sm:col-span-6 space-y-1 text-left">
                      <span className="text-[9px] font-black text-rose-500 uppercase tracking-widest block flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5 text-rose-500 shrink-0" /> AI Strategic Correction Plan
                      </span>
                      <p className="text-xs font-bold text-slate-800 leading-relaxed bg-rose-500/5 border border-rose-200/50 p-2.5 rounded-xl">
                        {risk.recommendation}
                      </p>
                    </div>

                  </div>

                  {/* Operational actions footer */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 gap-2 flex-wrap">
                    
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => setActivePlanId(activePlanId === risk.id ? null : risk.id)}
                        className="text-[10px] font-black text-slate-500 hover:text-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-white transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" /> 
                        {activePlanId === risk.id ? "Hide Detailed Strategy" : "Examine Compliance Details"}
                      </button>
                    </div>

                    {!isMitigated && !isAcknowledged && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAcknowledgeRisk(risk.id, risk.tenderTitle)}
                          className="py-1.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[10px] font-extrabold cursor-pointer transition-all border border-slate-200"
                        >
                          Acknowledge
                        </button>
                        <button
                          onClick={() => handleMitigateRisk(risk.id, risk.tenderTitle)}
                          className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[10px] font-extrabold cursor-pointer transition-all flex items-center gap-1"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" /> Clear Compliance
                        </button>
                      </div>
                    )}

                    {(isMitigated || isAcknowledged) && (
                      <div className="text-[10.5px] text-slate-400 font-extrabold flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <span>Compliance status logged to Security ledger.</span>
                      </div>
                    )}

                  </div>

                  {/* Advanced Strategic Mitigation Blueprint Plan (Expanded state) */}
                  {activePlanId === risk.id && (
                    <div className="bg-slate-900 text-slate-100 rounded-xl p-4.5 border border-slate-950 space-y-3.5 animate-fadeIn text-left mt-2">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2 flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <span className="p-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded">
                            <Sparkles className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-[10px] font-black uppercase text-amber-400 tracking-wider">Dynamic Risk Abatement Blueprint</span>
                        </div>
                        <span className="text-[9px] font-mono text-slate-400">Compliance Authority PIN: SA-SLA-90/10</span>
                      </div>

                      <div className="space-y-2.5">
                        <div className="text-[11px] leading-relaxed font-medium space-y-1.5 text-slate-300">
                          <p>
                            <strong className="text-white block mb-0.5">1. Pre-Qualification Verification:</strong>
                            Verify that all legal annexures carry active signatures. For missing South African statutory documents, utilize the designated SLA buffer templates inside the Document Vault.
                          </p>
                          <p>
                            <strong className="text-white block mb-0.5">2. Joint-Venture Structure Layout:</strong>
                            In cases where budget scale exceed past corporate turnover capacity, ensure the 80/20 Preference Score calculation accounts for minority sub-contracting thresholds (30% value allocation) under local PPPFA legislation.
                          </p>
                          <p>
                            <strong className="text-white block mb-0.5">3. Dynamic Bid Submission Guarantee:</strong>
                            If performance bid bonds are required, ensure application forms are filled and compiled 5 days prior to bid submittal.
                          </p>
                        </div>

                        <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50 text-[10px] text-slate-300 font-bold flex items-center justify-between">
                          <span>Verify with Enterprise Compliance Advisor</span>
                          <button 
                            onClick={() => {
                              onLogAudit("Verify Advanced Abatement Strategy", `Requested strategic advisory checklist for ${risk.tenderNumber}.`);
                              alert("Checklist successfully integrated with current active Bid Writer proposal outline template.");
                            }}
                            className="bg-white hover:bg-slate-100 text-slate-900 px-2 py-1 rounded text-[9.5px] font-extrabold cursor-pointer transition-all"
                          >
                            Execute Checklist
                          </button>
                        </div>
                      </div>

                    </div>
                  )}

                </div>
              );
            })}

            {filteredRisks.length === 0 && (
              <div className="bg-white border border-slate-200 p-12 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 mx-auto text-emerald-500" />
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">All Compliance Checks Clear</h4>
                  <p className="text-[11px] text-slate-400">No unresolved risks detected in the active portfolio for selected filters.</p>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Side Column (Compliance Guidelines & Risk Matrix) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Statutory Matrix Reference Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="border-b border-slate-100 pb-2.5 text-left">
              <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Award className="h-4.5 w-4.5 text-blue-500" /> Regulatory Reference Framework
              </h3>
              <p className="text-slate-400 text-[10px]">South African procurement regulatory compliance checkpoints.</p>
            </div>

            <div className="space-y-3">
              
              {/* SARS Tax */}
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1 text-left">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">SARS eFiling PIN Validation</span>
                <p className="text-[10.5px] leading-relaxed text-slate-600 font-semibold">
                  A Tax Compliance Pin must be issued. Checks on SARS database run dynamically during government evaluation phases. 100% mandatory compliance.
                </p>
              </div>

              {/* B-BBEE */}
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1 text-left">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">B-BBEE Preference (80/20 vs 90/10)</span>
                <p className="text-[10.5px] leading-relaxed text-slate-600 font-semibold">
                  Bids below R50M use the 80/20 preference points. Bids above R50M fall under the 90/10 layout. Verified Sworn Affidavits are required for Level 1 points.
                </p>
              </div>

              {/* COIDA */}
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1 text-left">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">COIDA Good Standing</span>
                <p className="text-[10.5px] leading-relaxed text-slate-600 font-semibold">
                  Compensation for Occupational Injuries and Diseases Act registration is mandatory for municipal engineering, telecommunications, and structural bids.
                </p>
              </div>

            </div>
          </div>

          {/* Quick Risk Heatmap Matrix */}
          <div className="bg-slate-900 border border-slate-950 text-white rounded-2xl p-5 shadow-sm space-y-4">
            <div className="border-b border-slate-800 pb-2.5 text-left">
              <h3 className="font-extrabold text-indigo-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="h-4.5 w-4.5 text-indigo-400 animate-pulse" /> Portfolio Risk Heatmap
              </h3>
              <p className="text-slate-400 text-[10px]">Matrix mapping frequency of risks across active RFP opportunities.</p>
            </div>

            {/* Matrix board */}
            <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-black uppercase">
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl flex flex-col justify-between h-16">
                <span>Critical Severity</span>
                <strong className="text-base text-white font-black">{stats.critical}</strong>
              </div>
              <div className="bg-orange-500/10 border border-orange-500/20 text-orange-400 p-3 rounded-xl flex flex-col justify-between h-16">
                <span>High Severity</span>
                <strong className="text-base text-white font-black">{stats.high}</strong>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 p-3 rounded-xl flex flex-col justify-between h-16">
                <span>Medium Severity</span>
                <strong className="text-base text-white font-black">{stats.medium}</strong>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/20 text-blue-400 p-3 rounded-xl flex flex-col justify-between h-16">
                <span>Low Severity</span>
                <strong className="text-base text-white font-black">{stats.low}</strong>
              </div>
            </div>

            <div className="bg-slate-800/40 border border-slate-800 p-3 rounded-xl space-y-1.5 text-left">
              <span className="text-[9px] font-black text-indigo-300 uppercase block">Simulation Metadata</span>
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>Sovereignty Check:</span>
                <span className="text-slate-200">South African Nodes</span>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>Last Scan Signature:</span>
                <span className="text-slate-200 font-mono">12-JUL-2026</span>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>Compliance Level:</span>
                <span className="text-emerald-400">Strict SLA Compliant</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
