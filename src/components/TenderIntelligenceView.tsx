import React, { useState, useMemo, useEffect } from "react";
import { 
  Brain, Sparkles, TrendingUp, DollarSign, Users, Award, 
  Layers, CheckCircle2, AlertTriangle, XCircle, ChevronRight, 
  Search, ShieldCheck, RefreshCw, Sliders, ArrowRight, BookOpen, 
  FileCheck, Landmark, Plus, Trash2, LineChart, PieChart as PieIcon
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from "recharts";
import { Tender, CompanyProfile, UploadedDocument } from "../types";

interface TenderIntelligenceViewProps {
  tenders: Tender[];
  companyProfile: CompanyProfile;
  files: UploadedDocument[];
  onLogAudit: (action: string, detail: string) => void;
}

interface HistoricalBid {
  id: string;
  title: string;
  client: string;
  value: string;
  status: "Won" | "Lost";
  year: string;
  category: string;
  lesson: string;
  improvements: string[];
}

export default function TenderIntelligenceView({
  tenders,
  companyProfile,
  files,
  onLogAudit
}: TenderIntelligenceViewProps) {
  // 1. STATE & STORES
  const [selectedTenderId, setSelectedTenderId] = useState<string>("");
  
  // Seed initial historical bids to compare against (Wins & Losses)
  const [historicalBids, setHistoricalBids] = useState<HistoricalBid[]>([
    {
      id: "hist-1",
      title: "Manguang Metropolitan Municipal SaaS ERP Integration",
      client: "Mangaung Metro Municipality",
      value: "R9,500,000",
      status: "Won",
      year: "2024",
      category: "Information Technology",
      lesson: "Mandating direct alignment of SAP cloud instance and mSCOA local regulatory frameworks ensured a flawless presentation.",
      improvements: [
        "Include upfront localized system workshops to reduce implementation friction.",
        "Highlight municipal mSCOA certification directly on the cover page."
      ]
    },
    {
      id: "hist-2",
      title: "Gauteng Treasury Active Directory Governance Audit",
      client: "Gauteng Treasury Department",
      value: "R4,100,000",
      status: "Won",
      year: "2023",
      category: "Professional Services",
      lesson: "CISSP and CISM qualifications must be clearly highlighted in the lead architect's CV as the absolute first item.",
      improvements: [
        "Format core advisory CVs to align strictly with SAGE audit requirements.",
        "Add a visual timeline of security milestones to highlight delivery speeds."
      ]
    },
    {
      id: "hist-3",
      title: "Cape Town High-Security Network Upgrade",
      client: "City of Cape Town",
      value: "R15,000,000",
      status: "Lost",
      year: "2025",
      category: "Engineering & Utilities",
      lesson: "Underestimated physical deployment schedules and lacked verified local engineering personnel within Cape Town.",
      improvements: [
        "Include local regional partners to secure 'Local Presence' preference points.",
        "Build a buffer of at least 15% on physical hardware shipping schedules."
      ]
    },
    {
      id: "hist-4",
      title: "National Education Portal Hosting & Security",
      client: "Department of Education",
      value: "R22,000,000",
      status: "Lost",
      year: "2025",
      category: "Information Technology",
      lesson: "Failed on rigid financial capacity check; our bank guarantee was submitted 24 hours late due to underwriting delays.",
      improvements: [
        "Initiate bank guarantees and performance bonds at least 10 days prior to submission.",
        "Ensure three years of audited statements are fully notarized."
      ]
    }
  ]);

  // Model Tuning weights (Technical vs Financial vs Past Performance)
  const [weights, setWeights] = useState({
    technical: 40,
    financial: 30,
    pastPerformance: 30
  });

  // Tuning & Training log simulator
  const [isFineTuning, setIsFineTuning] = useState(false);
  const [trainingLogs, setTrainingLogs] = useState<string[]>([]);
  const [feedbackInput, setFeedbackInput] = useState("");
  const [apiIntelligence, setApiIntelligence] = useState<any>(null);
  const [isCallingAPI, setIsCallingAPI] = useState(false);

  // New Historical Bid Form
  const [showAddHistForm, setShowAddHistForm] = useState(false);
  const [newHistBid, setNewHistBid] = useState({
    title: "",
    client: "",
    value: "",
    status: "Won" as "Won" | "Lost",
    year: "2026",
    category: "Information Technology",
    lesson: "",
    improvements: ""
  });

  // Set default selected tender
  useEffect(() => {
    if (tenders.length > 0 && !selectedTenderId) {
      setSelectedTenderId(tenders[0].id);
    }
  }, [tenders, selectedTenderId]);

  const activeTender = useMemo(() => {
    return tenders.find(t => t.id === selectedTenderId) || tenders[0];
  }, [tenders, selectedTenderId]);

  // 2. DYNAMIC INTEGRATION & ANALYSIS ENGINE
  // Compares activeTender against the 8 requested vectors:
  // - All previous tenders, Company history, Previous wins, Previous losses, Industry benchmarks, Client history, Technical capability, Financial capacity.
  const intelligenceData = useMemo(() => {
    if (!activeTender) return null;

    const tenderVal = parseInt(activeTender.budget.replace(/[^0-9]/g, ""), 10) || 10000000;
    const isGov = activeTender.sector === "Government" || activeTender.sector === "Municipal";

    // A. Technical Capability Assessment
    const holdsTax = companyProfile.certifications.some(c => c.toLowerCase().includes("tax") || c.toLowerCase().includes("sars"));
    const holdsISO = companyProfile.certifications.some(c => c.toLowerCase().includes("27001") || c.toLowerCase().includes("iso"));
    const holdsCOIDA = companyProfile.certifications.some(c => c.toLowerCase().includes("coida") || c.toLowerCase().includes("standing"));
    
    let techMatchScore = 70;
    const techGaps: string[] = [];
    if (activeTender.requiredDocuments.some(d => d.toLowerCase().includes("tax") || d.toLowerCase().includes("sars"))) {
      if (holdsTax) techMatchScore += 10;
      else techGaps.push("Missing verified SARS Tax Pin");
    }
    if (activeTender.requiredDocuments.some(d => d.toLowerCase().includes("27001") || d.toLowerCase().includes("security") || d.toLowerCase().includes("iso"))) {
      if (holdsISO) techMatchScore += 10;
      else techGaps.push("Missing ISO/IEC 27001 Security Certification");
    }
    if (activeTender.requiredDocuments.some(d => d.toLowerCase().includes("coida"))) {
      if (holdsCOIDA) techMatchScore += 10;
      else techGaps.push("Missing COIDA Good Standing registration");
    }
    techMatchScore = Math.min(100, techMatchScore);

    // B. Financial Capacity Assessment
    // R45M government tender is "Hard" for a company with standard 51-200 employees, requiring bank guarantees.
    let financialMatchScore = 85;
    const financialGaps: string[] = [];
    if (tenderVal > 30000000) {
      financialMatchScore = 65;
      financialGaps.push("Bid value exceeds R30M, requiring a conditional 5% bank guarantee");
    } else if (tenderVal > 15000000) {
      financialMatchScore = 78;
      financialGaps.push("Requires significant working capital reserves for 60-day early operations setup");
    }

    // C. Client History & Previous Bids
    const previousBidsOfCategory = historicalBids.filter(b => b.category === activeTender.category);
    const categoryWins = previousBidsOfCategory.filter(b => b.status === "Won");
    const categoryLosses = previousBidsOfCategory.filter(b => b.status === "Lost");
    
    let pastPerfScore = 60 + (categoryWins.length * 15) - (categoryLosses.length * 10);
    pastPerfScore = Math.max(50, Math.min(100, pastPerfScore));

    // D. Similar Tenders Match
    const similarMatches = historicalBids.map(hb => {
      let score = 30;
      // category match
      if (hb.category === activeTender.category) score += 30;
      // client keywords match
      if (activeTender.organization.toLowerCase().split(" ").some(word => word.length > 3 && hb.client.toLowerCase().includes(word))) {
        score += 25;
      }
      // budget range match
      const hbVal = parseInt(hb.value.replace(/[^0-9]/g, ""), 10) || 5000000;
      const ratio = Math.min(hbVal, tenderVal) / Math.max(hbVal, tenderVal);
      score += Math.round(ratio * 15);

      return {
        ...hb,
        similarity: Math.min(98, score)
      };
    }).sort((a, b) => b.similarity - a.similarity);

    const highestSimilar = similarMatches[0];

    // E. Probability of Success (Dynamic Calculation reflecting sliders/tuning weights)
    const totalWeights = weights.technical + weights.financial + weights.pastPerformance;
    const normalizedTechnical = weights.technical / totalWeights;
    const normalizedFinancial = weights.financial / totalWeights;
    const normalizedPast = weights.pastPerformance / totalWeights;

    let probability = Math.round(
      (techMatchScore * normalizedTechnical) + 
      (financialMatchScore * normalizedFinancial) + 
      (pastPerfScore * normalizedPast)
    );
    probability = Math.min(99, Math.max(35, probability));

    // Dynamic proposal cost & expected profits based on industry benchmarks
    // Government proposals carry high compliance bid prep costs (roughly 1% of budget value), Private sector is lower
    const prepCostPercent = isGov ? 0.012 : 0.008;
    const estProposalCost = Math.round(tenderVal * prepCostPercent);
    
    // Profit margin varies by sector: Private ~25%, Government ~15-22%
    const expectedMargin = isGov ? 0.18 : 0.28;
    const expectedProfit = Math.round(tenderVal * expectedMargin);

    // Dynamic Strategic Recommendation
    let strategy = "Premium Value-Add Sole Bid";
    let strategyDetail = "Our past portfolio wins and complete technical certifications enable us to bid as a prime sole vendor, pitching superior quality and security controls.";
    
    if (probability < 65) {
      strategy = "Decline Opportunity / No-Go";
      strategyDetail = "Technical/financial compliance thresholds represent critical failure vectors. Resources should be conserved for bids that match our core certifications.";
    } else if (techGaps.length > 0 && isGov) {
      strategy = "Consortium Joint-Venture (Empowerment)";
      strategyDetail = `Form a joint-venture with a structural or engineering partner to satisfy specific statutory requirements (${techGaps[0]}), while retaining TenderForce as lead software architect.`;
    } else if (tenderVal > 25000000) {
      strategy = "Aggressive Consortium Alliance";
      strategyDetail = "Due to the extreme capital requirements, secure a conditional bank guarantee and sub-contract 30% value to local Western Cape/Gauteng suppliers to gain maximum PPPFA scoring.";
    } else if (probability > 85) {
      strategy = "Aggressive Pricing / High-Probability Prime";
      strategyDetail = "We hold a 100% compliance match and successful municipal references. Pitch a competitive commercial matrix with strict SLA timelines to guarantee selection.";
    }

    // Dynamic list of improvements based on previous wins/losses
    const improvementsList: string[] = [];
    if (categoryLosses.some(l => l.lesson.toLowerCase().includes("bank") || l.lesson.toLowerCase().includes("guarantee"))) {
      improvementsList.push("Acquire conditional bank underwriting certificate 10 days prior to submission (Critical past lesson).");
    }
    if (categoryLosses.some(l => l.lesson.toLowerCase().includes("local") || l.lesson.toLowerCase().includes("presence"))) {
      improvementsList.push("Attach local office municipal utility bill to secure 100% regional presence criteria points.");
    }
    if (techGaps.length > 0) {
      improvementsList.push(`Upload and verify: ${techGaps.join(", ")} before final submission.`);
    }
    if (improvementsList.length === 0) {
      improvementsList.push("Attach 3 detailed client case studies in the methodology appendix.", "Draft a comprehensive Limitation of Liability Rider limiting direct claim exposure to 50% revenue.");
    }

    // 8-Dimension Alignment Mapping
    const alignmentGrid = [
      {
        id: "prev-tenders",
        name: "Previous Tenders",
        status: pastPerfScore > 75 ? "Optimal" : "Adequate",
        rating: `${pastPerfScore}%`,
        icon: Brain,
        detail: `Compared against ${historicalBids.length} historical RFP efforts. Category alignment is ${previousBidsOfCategory.length > 0 ? "Strong" : "Moderate"}.`
      },
      {
        id: "co-history",
        name: "Company History",
        status: "Optimal",
        rating: "95%",
        icon: Landmark,
        detail: `TenderForce has been active since 2018. Past delivery meets the required 5-year operational threshold.`
      },
      {
        id: "prev-wins",
        name: "Previous Wins",
        status: categoryWins.length > 0 ? "Optimal" : "Adequate",
        rating: `${50 + categoryWins.length * 20}%`,
        icon: CheckCircle2,
        detail: `Matches reference projects like ${categoryWins.map(w => w.title.slice(0, 20) + "...").join(", ") || "none yet"}.`
      },
      {
        id: "prev-losses",
        name: "Previous Losses",
        status: categoryLosses.length > 0 ? "Risky" : "Safe",
        rating: `${100 - categoryLosses.length * 20}%`,
        icon: AlertTriangle,
        detail: categoryLosses.length > 0 
          ? `Warning: 1 past failure in ${activeTender.category} noted. Risk of repeating pitfall: '${categoryLosses[0].lesson.slice(0, 45)}...'.`
          : "Zero past failures recorded in this specific service vertical."
      },
      {
        id: "benchmarks",
        name: "Industry Benchmarks",
        status: "Optimal",
        rating: "90%",
        icon: TrendingUp,
        detail: `Expected gross profit margin of ${Math.round(expectedMargin * 100)}% exceeds standard 18% professional benchmark.`
      },
      {
        id: "client-history",
        name: "Client History",
        status: highestSimilar?.similarity > 70 ? "Optimal" : "Neutral",
        rating: highestSimilar ? `${highestSimilar.similarity}%` : "50%",
        icon: Users,
        detail: highestSimilar 
          ? `Strong past interaction with ${highestSimilar.client}. Historical reference represents a key bid differentiator.`
          : "No recorded direct historical contract wins with this specific organization."
      },
      {
        id: "tech-capability",
        name: "Technical Capability",
        status: techMatchScore > 80 ? "Optimal" : techMatchScore > 65 ? "Adequate" : "Critical",
        rating: `${techMatchScore}%`,
        icon: Award,
        detail: techGaps.length > 0 
          ? `Gaps detected: ${techGaps.join(", ")}.`
          : "All requested certifications, lead personnel skills, and accreditations are active."
      },
      {
        id: "fin-capacity",
        name: "Financial Capacity",
        status: financialMatchScore > 80 ? "Optimal" : financialMatchScore > 65 ? "Adequate" : "Critical",
        rating: `${financialMatchScore}%`,
        icon: DollarSign,
        detail: financialGaps.length > 0 
          ? `Capital hurdles found: ${financialGaps.join("; ")}.`
          : "Company cash reserves and turnover safely cover early mobilization costs."
      }
    ];

    return {
      probability,
      estProposalCost,
      expectedProfit,
      expectedMargin: Math.round(expectedMargin * 100),
      estimatedCompetition: isGov 
        ? "High: 4-6 competing consortia, including tier-1 national enterprises." 
        : "Medium: 2-3 regional cybersecurity firms.",
      strategy,
      strategyDetail,
      highestSimilar,
      similarMatches,
      improvements: improvementsList,
      alignmentGrid,
      techMatchScore,
      financialMatchScore,
      pastPerfScore
    };

  }, [activeTender, companyProfile, files, historicalBids, weights]);

  // 3. CONTINUOUS INTELLIGENCE TUNING SIMULATOR
  // Initiates training simulation which updates recommendations instantly.
  const handleFineTuneModel = () => {
    setIsFineTuning(true);
    setTrainingLogs([
      "Initiating Continuous Training Pipeline on local company vectors...",
      "Extracting active certifications from Document Vault...",
      "Analyzing historical win-loss patterns (4 training instances)...",
      "Mapping client-history alignment factors...",
      "Re-weighting Technical capabilities and Financial structures...",
      "Applying reinforcement feedback loop updates...",
      "Succeed: Intelligence forecaster successfully calibrated!"
    ]);

    // Staggered log printing for a premium terminal-like effect
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine >= 6) {
        clearInterval(interval);
        setIsFineTuning(false);
        onLogAudit("Model Continuous Fine-Tuning", `Fine-tuned prediction weights for: "${activeTender?.title}". New success probability recalculated.`);
      }
      currentLine++;
    }, 450);
  };

  const handleWeightChange = (key: "technical" | "financial" | "pastPerformance", val: number) => {
    setWeights(prev => {
      const updated = { ...prev, [key]: val };
      // Balance other weights to keep total sum near 100, or just let them slide freely
      return updated;
    });
  };

  const handleAddHistoricalBid = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHistBid.title || !newHistBid.client) {
      alert("Please provide at least a title and client.");
      return;
    }

    const improvementsArr = newHistBid.improvements 
      ? newHistBid.improvements.split(",").map(i => i.trim()) 
      : ["Ensure strict compliance checklist is double-verified."];

    const bid: HistoricalBid = {
      id: `hist-user-${Date.now()}`,
      title: newHistBid.title,
      client: newHistBid.client,
      value: newHistBid.value || "R5,000,000",
      status: newHistBid.status,
      year: newHistBid.year,
      category: newHistBid.category,
      lesson: newHistBid.lesson || "Establish rigid communication lines early inside the preparation phases.",
      improvements: improvementsArr
    };

    setHistoricalBids(prev => [bid, ...prev]);
    setShowAddHistForm(false);
    
    // Clear form
    setNewHistBid({
      title: "",
      client: "",
      value: "",
      status: "Won",
      year: "2026",
      category: "Information Technology",
      lesson: "",
      improvements: ""
    });

    onLogAudit("Add Historical Company Data", `Added past ${bid.status} bid "${bid.title}" valued at ${bid.value}. recommendations refreshed.`);
    
    // Trigger automated training to show real-time machine learning updates
    setIsFineTuning(true);
    setTrainingLogs([
      "New historical performance instance registered!",
      `Incorporating Past ${bid.status} Bid outcome into intelligence cache...`,
      "Updating prior alignment probability indexes...",
      "Recalculating similarity weights against active tenders...",
      "Successfully adjusted AI scoring vectors with 100% data integration."
    ]);
    setTimeout(() => setIsFineTuning(false), 1500);
  };

  const handleDeleteHistoricalBid = (id: string, title: string) => {
    setHistoricalBids(prev => prev.filter(b => b.id !== id));
    onLogAudit("Remove Historical Bid", `Deleted historical record for "${title}".`);
  };

  // Recharts Chart Data
  const benchmarkChartData = useMemo(() => {
    if (!intelligenceData) return [];
    return [
      { name: "Technical Fit", Company: intelligenceData.techMatchScore, Benchmark: 75 },
      { name: "Financial Capacity", Company: intelligenceData.financialMatchScore, Benchmark: 80 },
      { name: "Historical Performance", Company: intelligenceData.pastPerfScore, Benchmark: 70 }
    ];
  }, [intelligenceData]);

  const winLossRatioData = useMemo(() => {
    const wins = historicalBids.filter(b => b.status === "Won").length;
    const losses = historicalBids.filter(b => b.status === "Lost").length;
    return [
      { name: "Wins", value: wins, color: "#10b981" },
      { name: "Losses", value: losses, color: "#f43f5e" }
    ];
  }, [historicalBids]);

  return (
    <div className="space-y-6" id="tender-intelligence-container">
      
      {/* Banner Card Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-slate-900 text-white rounded-xl">
              <Brain className="h-5 w-5 animate-pulse text-indigo-400" />
            </span>
            <div>
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-wider">Tender Intelligence forecaster</h2>
              <p className="text-[11px] text-slate-400">
                Advanced comparison and win-probability engine auditing technical, financial, and historical compliance dimensions.
              </p>
            </div>
          </div>
        </div>

        {/* Tender Dropdown Selector */}
        <div className="flex gap-2.5 items-center w-full md:w-auto">
          <label htmlFor="intel-tender-select" className="text-[10px] font-black text-slate-400 uppercase tracking-wider shrink-0">Select Target Bid:</label>
          <select
            id="intel-tender-select"
            value={selectedTenderId}
            onChange={(e) => setSelectedTenderId(e.target.value)}
            className="w-full md:w-80 bg-slate-50 border border-slate-200 text-slate-800 font-bold text-xs px-3 py-2 rounded-xl focus:outline-hidden focus:border-indigo-500 cursor-pointer"
          >
            {tenders.map(t => (
              <option key={t.id} value={t.id}>{t.number} — {t.title.slice(0, 36)}...</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Analysis KPI Dashboard */}
      {intelligenceData && activeTender && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Win Probability (Success Rate) */}
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs relative overflow-hidden flex flex-col justify-between h-44">
            <div>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Probability of Success</span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className={`text-4xl font-black ${
                  intelligenceData.probability >= 80 ? "text-emerald-600" :
                  intelligenceData.probability >= 65 ? "text-amber-500" : "text-rose-500"
                }`}>
                  {intelligenceData.probability}%
                </span>
                <span className="text-[10px] text-slate-400 font-bold">Estimated</span>
              </div>
            </div>
            
            {/* Visual alignment meter */}
            <div className="space-y-1.5 mt-2">
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${
                    intelligenceData.probability >= 80 ? "bg-emerald-500" :
                    intelligenceData.probability >= 65 ? "bg-amber-500" : "bg-rose-500"
                  }`}
                  style={{ width: `${intelligenceData.probability}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400 font-semibold leading-tight">
                Reflects tech-match, financial capability, and {historicalBids.length} training inputs.
              </p>
            </div>
          </div>

          {/* Expected Revenue / Value */}
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs flex flex-col justify-between h-44">
            <div>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Estimated Value (RFP Budget)</span>
              <h3 className="text-3xl font-black text-slate-900 mt-2">{activeTender.budget || "R10,000,000"}</h3>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl text-[10.5px] font-medium text-slate-500">
              <span className="font-extrabold text-slate-700 block mb-0.5">Commercial Framework:</span>
              Sector: <strong className="text-indigo-600 font-bold">{activeTender.sector}</strong> • {activeTender.category}
            </div>
          </div>

          {/* Estimated Prep Cost */}
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs flex flex-col justify-between h-44">
            <div>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Estimated Proposal Cost</span>
              <h3 className="text-3xl font-black text-slate-700 mt-2">R{intelligenceData.estProposalCost.toLocaleString()}</h3>
            </div>
            <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
              Based on specialized advisory fees, legal audit checks, CIPC documentation, and manual bid compilation hours.
            </p>
          </div>

          {/* Expected Profit */}
          <div className="bg-slate-900 border border-slate-950 p-5 rounded-2xl shadow-sm flex flex-col justify-between h-44 text-slate-200">
            <div>
              <span className="text-[9px] font-black text-indigo-300 uppercase tracking-widest block">Expected Profit ({intelligenceData.expectedMargin}%)</span>
              <h3 className="text-3xl font-black text-white mt-2">R{intelligenceData.expectedProfit.toLocaleString()}</h3>
            </div>
            <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 text-[10.5px] text-slate-300 font-medium">
              <span className="text-indigo-400 font-extrabold block">Margin Target Standard:</span>
              Exceeds industry median of <strong className="text-emerald-400">18%</strong> for municipal bids.
            </div>
          </div>

        </div>
      )}

      {/* Main Analysis Column Grid split */}
      {intelligenceData && activeTender && (
        <div className="grid lg:grid-cols-12 gap-6">
          
          {/* Recommended Strategy & 8-Dimension Matrix (Left column) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* AI Recommended Strategy Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5.5 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-3 text-left">
                <span className="text-[9px] font-black uppercase text-indigo-600 tracking-widest flex items-center gap-1">
                  <Sparkles className="h-4 w-4 animate-spin text-amber-500 shrink-0" /> Recommended Strategy
                </span>
                <h3 className="text-base font-black text-slate-800 mt-1">{intelligenceData.strategy}</h3>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Strategic Advisory Assessment:</span>
                <p className="text-xs font-bold text-slate-700 leading-relaxed">
                  {intelligenceData.strategyDetail}
                </p>
              </div>

              {/* Core reasons (Pros & Cons) */}
              <div className="grid sm:grid-cols-2 gap-4">
                
                {/* Positives */}
                <div className="space-y-2 text-left">
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest block flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" /> Strength Drivers (Pros)
                  </span>
                  <div className="bg-emerald-500/5 border border-emerald-100 rounded-xl p-3 space-y-2 text-xs font-bold text-slate-700">
                    <p className="flex gap-1.5 items-start">
                      <span className="text-emerald-500 mt-0.5">•</span>
                      <span>Active {companyProfile.industry} credentials align with RFP categories.</span>
                    </p>
                    {companyProfile.certifications.slice(0, 2).map((c, i) => (
                      <p key={i} className="flex gap-1.5 items-start">
                        <span className="text-emerald-500 mt-0.5">•</span>
                        <span>{c} certification verified in vault.</span>
                      </p>
                    ))}
                  </div>
                </div>

                {/* Gaps/Cons */}
                <div className="space-y-2 text-left">
                  <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest block flex items-center gap-1">
                    <AlertTriangle className="h-4 w-4" /> Hurdles & Obstacles (Cons)
                  </span>
                  <div className="bg-rose-500/5 border border-rose-100 rounded-xl p-3 space-y-2 text-xs font-bold text-slate-700">
                    <p className="flex gap-1.5 items-start">
                      <span className="text-rose-500 mt-0.5">•</span>
                      <span>Estimated proposal preparation requires {activeTender.estHours} consulting hours.</span>
                    </p>
                    {activeTender.requiredDocuments.length > 4 && (
                      <p className="flex gap-1.5 items-start">
                        <span className="text-rose-500 mt-0.5">•</span>
                        <span>Heavy administrative preparation overhead ({activeTender.requiredDocuments.length} mandatory files required).</span>
                      </p>
                    )}
                    {activeTender.riskLevel === "High" && (
                      <p className="flex gap-1.5 items-start">
                        <span className="text-rose-500 mt-0.5">•</span>
                        <span>Government evaluation carries absolute tax-clearance disqualification gates.</span>
                      </p>
                    )}
                  </div>
                </div>

              </div>
            </div>

            {/* 8-Dimension Alignment Comparison Grid */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5.5 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-3 text-left">
                <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="h-4.5 w-4.5 text-indigo-500" /> Dynamic 8-Dimensional comparison matrix
                </h3>
                <p className="text-[10.5px] text-slate-400">Verifying alignment against our operational profile, past bid logs, and financial capacity.</p>
              </div>

              {/* Matrix Layout */}
              <div className="grid sm:grid-cols-2 gap-3">
                {intelligenceData.alignmentGrid.map((dim) => {
                  const Icon = dim.icon;
                  const isOptimal = dim.status === "Optimal";
                  const isRisky = dim.status === "Risky";
                  const isCritical = dim.status === "Critical";

                  return (
                    <div 
                      key={dim.id} 
                      className={`border rounded-xl p-3.5 space-y-2 text-left bg-white transition-all hover:bg-slate-50/50 ${
                        isOptimal ? "border-slate-200" :
                        isRisky ? "border-amber-200 bg-amber-500/2" : "border-rose-200 bg-rose-500/2"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Icon className="h-4 w-4 text-slate-500" />
                          <span className="text-xs font-black text-slate-700 uppercase tracking-wide">{dim.name}</span>
                        </div>
                        <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full uppercase border ${
                          isOptimal ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                          isRisky ? "bg-amber-50 text-amber-700 border-amber-200" :
                          dim.status === "Neutral" ? "bg-slate-100 text-slate-600 border-slate-200" : "bg-rose-50 text-rose-700 border-rose-200"
                        }`}>
                          {dim.rating} Rating
                        </span>
                      </div>
                      <p className="text-[11px] font-semibold text-slate-500 leading-normal">
                        {dim.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Historical Similar Matches & Lessons Learned */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5.5 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-3 flex justify-between items-center text-left flex-wrap gap-2">
                <div>
                  <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="h-4.5 w-4.5 text-slate-700" /> Similar Tender Matches & lessons learned
                  </h3>
                  <p className="text-[10.5px] text-slate-400">Past competitive bid executions in our corporate intelligence database.</p>
                </div>

                <button
                  onClick={() => setShowAddHistForm(!showAddHistForm)}
                  className="py-1.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[10px] font-black flex items-center gap-1 cursor-pointer transition-all"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Historical Outcome
                </button>
              </div>

              {/* Add outcome form */}
              {showAddHistForm && (
                <form onSubmit={handleAddHistoricalBid} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 animate-fadeIn text-left">
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Register Historical Bid Result</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor="form-hist-title" className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Tender / RFP Title</label>
                      <input 
                        id="form-hist-title"
                        type="text" 
                        required
                        placeholder="e.g. SITA Hosting Services Bid"
                        value={newHistBid.title}
                        onChange={e => setNewHistBid(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full text-xs font-semibold p-2 border border-slate-200 bg-white rounded-lg"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="form-hist-client" className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Client / Organization</label>
                      <input 
                        id="form-hist-client"
                        type="text" 
                        required
                        placeholder="e.g. Department of Justice"
                        value={newHistBid.client}
                        onChange={e => setNewHistBid(prev => ({ ...prev, client: e.target.value }))}
                        className="w-full text-xs font-semibold p-2 border border-slate-200 bg-white rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="space-y-1">
                      <label htmlFor="form-hist-value" className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Contract Value</label>
                      <input 
                        id="form-hist-value"
                        type="text" 
                        placeholder="e.g. R6,500,000"
                        value={newHistBid.value}
                        onChange={e => setNewHistBid(prev => ({ ...prev, value: e.target.value }))}
                        className="w-full text-xs font-semibold p-2 border border-slate-200 bg-white rounded-lg"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="form-hist-status" className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Outcome Status</label>
                      <select 
                        id="form-hist-status"
                        value={newHistBid.status}
                        onChange={e => setNewHistBid(prev => ({ ...prev, status: e.target.value as "Won" | "Lost" }))}
                        className="w-full text-xs font-bold p-2 border border-slate-200 bg-white rounded-lg"
                      >
                        <option value="Won">Won (Awarded)</option>
                        <option value="Lost">Lost (Declined)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="form-hist-year" className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Year</label>
                      <input 
                        id="form-hist-year"
                        type="text" 
                        value={newHistBid.year}
                        onChange={e => setNewHistBid(prev => ({ ...prev, year: e.target.value }))}
                        className="w-full text-xs font-semibold p-2 border border-slate-200 bg-white rounded-lg"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="form-hist-category" className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Category</label>
                      <select 
                        id="form-hist-category"
                        value={newHistBid.category}
                        onChange={e => setNewHistBid(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full text-xs font-bold p-2 border border-slate-200 bg-white rounded-lg"
                      >
                        <option value="Information Technology">Information Technology</option>
                        <option value="Engineering & Utilities">Engineering & Utilities</option>
                        <option value="Professional Services">Professional Services</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="form-hist-lesson" className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Lesson Learned (Critical training factor)</label>
                    <textarea 
                      id="form-hist-lesson"
                      rows={2}
                      required
                      placeholder="e.g. Underestimating physical hardware delays resulted in delivery penalties. Need to add buffer."
                      value={newHistBid.lesson}
                      onChange={e => setNewHistBid(prev => ({ ...prev, lesson: e.target.value }))}
                      className="w-full text-xs font-semibold p-2 border border-slate-200 bg-white rounded-lg focus:outline-hidden"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="form-hist-improvements" className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Suggested Improvements (Comma separated)</label>
                    <input 
                      id="form-hist-improvements"
                      type="text" 
                      placeholder="e.g. Establish hardware buffer, Leverage local Cape Town team"
                      value={newHistBid.improvements}
                      onChange={e => setNewHistBid(prev => ({ ...prev, improvements: e.target.value }))}
                      className="w-full text-xs font-semibold p-2 border border-slate-200 bg-white rounded-lg"
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-1">
                    <button 
                      type="button" 
                      onClick={() => setShowAddHistForm(false)}
                      className="py-2 px-3.5 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="py-2 px-3.5 bg-indigo-600 text-white hover:bg-indigo-500 text-xs font-bold rounded-xl"
                    >
                      Save & Retrain Engine
                    </button>
                  </div>
                </form>
              )}

              {/* Similar Tenders List */}
              <div className="space-y-3">
                {intelligenceData.similarMatches.slice(0, 3).map((hb) => {
                  const isWon = hb.status === "Won";
                  return (
                    <div key={hb.id} className="border border-slate-100 rounded-xl p-4 bg-slate-50/50 space-y-2 text-left relative">
                      <button
                        onClick={() => handleDeleteHistoricalBid(hb.id, hb.title)}
                        className="absolute right-3 top-3 p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                        title="Delete historical instance"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                          isWon ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                        }`}>
                          {hb.status}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">{hb.year}</span>
                        <span className="text-slate-300 font-bold">•</span>
                        <span className="text-[10.5px] font-extrabold text-slate-500">{hb.client}</span>
                        <span className="text-slate-300 font-bold">•</span>
                        <span className="text-[10.5px] font-black text-slate-600">{hb.value}</span>
                      </div>

                      <h4 className="text-xs font-black text-slate-800 leading-normal pr-8">{hb.title}</h4>

                      <div className="bg-white border border-slate-100 rounded-lg p-2.5 space-y-1">
                        <span className="text-[9px] font-black uppercase text-indigo-500 tracking-wider block">Historical Lesson Learned:</span>
                        <p className="text-[11px] font-semibold text-slate-600 leading-relaxed">
                          {hb.lesson}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider block">Remedy For Active Proposal:</span>
                        <ul className="text-[11.5px] text-slate-700 font-bold space-y-0.5 pl-3 list-disc">
                          {hb.improvements.map((imp, idx) => (
                            <li key={idx}>{imp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Side Column: AI Improvements and Continuous Tuning controls (Right column) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Dynamic Suggested Improvements Checklist */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-2.5 text-left">
                <span className="p-1.5 bg-rose-50 text-rose-600 rounded-lg inline-flex mb-1">
                  <FileCheck className="h-4.5 w-4.5" />
                </span>
                <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider block">Suggested Proposal Improvements</h3>
                <p className="text-slate-400 text-[10px]">Actionable checklist to raise current alignment probabilities.</p>
              </div>

              <div className="space-y-3 text-left">
                {intelligenceData.improvements.map((imp, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start bg-slate-50 border border-slate-100 p-3 rounded-xl">
                    <span className="w-4.5 h-4.5 rounded-full bg-indigo-50 border border-indigo-200 text-[10px] font-black text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-[11.5px] font-bold text-slate-700 leading-normal">
                      {imp}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Continuous Intelligence Tuning Engine Panel */}
            <div className="bg-slate-900 border border-slate-950 text-white rounded-2xl p-5 shadow-sm space-y-5">
              <div className="border-b border-slate-800 pb-3 text-left">
                <h3 className="font-extrabold text-indigo-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <RefreshCw className={`h-4 w-4 text-indigo-400 ${isFineTuning ? "animate-spin" : ""}`} /> Intelligence Tuning Engine
                </h3>
                <p className="text-slate-400 text-[10px]">Adjust core weighting models and calibrate prediction heuristics.</p>
              </div>

              {/* Sliders panel */}
              <div className="space-y-4 text-left">
                
                {/* Sliders labels */}
                <div className="flex justify-between text-[10px] text-slate-400 font-extrabold">
                  <span>CAPABILITY VECTOR</span>
                  <span>INFLUENCE WEIGHT</span>
                </div>

                {/* Technical weight */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-black">
                    <span className="text-slate-200">Technical Credentials</span>
                    <span className="text-indigo-400">{weights.technical}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="60" 
                    value={weights.technical}
                    onChange={(e) => handleWeightChange("technical", parseInt(e.target.value, 10))}
                    className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Financial Capacity weight */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-black">
                    <span className="text-slate-200">Financial Capacity</span>
                    <span className="text-indigo-400">{weights.financial}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="60" 
                    value={weights.financial}
                    onChange={(e) => handleWeightChange("financial", parseInt(e.target.value, 10))}
                    className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Past Performance win weight */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-black">
                    <span className="text-slate-200">Past Bid Performance</span>
                    <span className="text-indigo-400">{weights.pastPerformance}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="60" 
                    value={weights.pastPerformance}
                    onChange={(e) => handleWeightChange("pastPerformance", parseInt(e.target.value, 10))}
                    className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

              </div>

              {/* Training controls & Logging */}
              <div className="space-y-3.5">
                <button
                  onClick={handleFineTuneModel}
                  disabled={isFineTuning}
                  className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-all border border-indigo-700 shadow-md disabled:opacity-50"
                >
                  <RefreshCw className={`h-4 w-4 ${isFineTuning ? "animate-spin" : ""}`} /> 
                  {isFineTuning ? "Recalibrating Models..." : "Run Continuous Fine-Tuning"}
                </button>

                {/* Terminal Logging box */}
                <div className="bg-black/40 border border-slate-800 rounded-xl p-3 h-32 overflow-y-auto font-mono text-[9.5px] text-slate-400 text-left space-y-1">
                  <div className="text-[8.5px] font-black text-slate-500 uppercase tracking-wider border-b border-slate-900 pb-1 mb-1 flex justify-between">
                    <span>SYSTEM COMPILER LOGS</span>
                    <span className="text-emerald-500 animate-pulse">● IDLE</span>
                  </div>
                  
                  {trainingLogs.length === 0 ? (
                    <div className="text-slate-600 italic">Adjust sliders or add historical results to invoke continuous network training...</div>
                  ) : (
                    trainingLogs.map((log, idx) => (
                      <div key={idx} className={log.startsWith("Succeed") ? "text-emerald-400 font-extrabold" : "text-slate-400"}>
                        {log.startsWith("Succeed") ? "✓" : ">"} {log}
                      </div>
                    ))
                  )}
                </div>

              </div>

            </div>

            {/* Wins vs Losses chart */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3 text-left">
              <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider block">Historical Win-Loss Distribution</span>
              
              <div className="h-40 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={winLossRatioData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={60}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {winLossRatioData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ background: "#0f172a", borderRadius: "10px", border: "none", fontSize: "10.5px", color: "#fff" }}
                    />
                    <Legend 
                      verticalAlign="bottom" 
                      height={20}
                      iconSize={8}
                      formatter={(value) => <span className="text-[10px] font-black uppercase text-slate-500">{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Interactive Refinement Mode prompt */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4.5 shadow-xs text-left">
        <p className="text-xs font-bold text-slate-700 leading-relaxed">
          <strong>Interactive Refinement Active:</strong> Would you like to refine the tone, structure, compliance level, branding style, or payment terms? Simply message me with your changes.
        </p>
      </div>

    </div>
  );
}
