import React, { useState } from "react";
import { 
  ArrowRight, ShieldCheck, Search, FileText, Database, Sparkles, 
  Clock, Users, FolderOpen, Bell, Award, BarChart3, ChevronDown, 
  Check, Lock, Landmark, Star, ExternalLink, HelpCircle, ArrowUpRight
} from "lucide-react";

// Premium Scalable Logo combining forward movement, documents, check mark, and growth
export function TenderFlowLogo({ className = "h-7 w-7", isMonochrome = false }) {
  return (
    <div className="flex items-center gap-2 select-none">
      <div className="relative">
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Document Shape */}
          <path 
            d="M5 19.5V4.5C5 3.39543 5.89543 2.5 7 2.5H14.5L19.5 7.5V19.5C19.5 20.6046 18.6046 21.5 17.5 21.5H7C5.89543 21.5 5 20.6046 5 19.5Z" 
            stroke={isMonochrome ? "currentColor" : "#0F172A"} 
            strokeWidth="2.2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          {/* Folded corner */}
          <path 
            d="M14.5 2.5V7.5H19.5" 
            stroke={isMonochrome ? "currentColor" : "#2563EB"} 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          {/* Dynamic forward-moving trend-line / check mark */}
          <path 
            d="M8.5 13L11 15.5L16.5 9.5" 
            stroke={isMonochrome ? "currentColor" : "#10B981"} 
            strokeWidth="2.8" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          {/* Bottom horizon anchor */}
          <path 
            d="M9 18.5H14.5" 
            stroke={isMonochrome ? "currentColor" : "#94A3B8"} 
            strokeWidth="1.5" 
            strokeLinecap="round" 
          />
        </svg>
        {/* Sparkle representing intelligent optimization */}
        {!isMonochrome && (
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping opacity-60" />
        )}
      </div>
      <span className={`font-sans font-extrabold tracking-tight text-lg ${isMonochrome ? "text-white" : "text-slate-900"}`}>
        Tender<span className={isMonochrome ? "text-white/95" : "text-blue-650"}>Flow</span>
      </span>
    </div>
  );
}

interface SaaSLandingPageProps {
  onSignInClick: () => void;
  onBookDemoClick: () => void;
  isAuthenticated?: boolean;
  onBackToConsoleClick?: () => void;
}

export default function SaaSLandingPage({ 
  onSignInClick, 
  onBookDemoClick,
  isAuthenticated = false,
  onBackToConsoleClick
}: SaaSLandingPageProps) {
  // Local active FAQ state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Local billing frequency state
  const [billingFrequency, setBillingFrequency] = useState<"monthly" | "annually">("annually");

  // Local testimonial filter state
  const [activeTestimonialTab, setActiveTestimonialTab] = useState<"construction" | "it" | "engineering">("it");

  // Local interactive demo state (mockup switcher)
  const [demoActiveSection, setDemoActiveSection] = useState<"rfp" | "draft" | "compliance">("rfp");

  const handleTrialClick = () => {
    if (isAuthenticated && onBackToConsoleClick) {
      onBackToConsoleClick();
    } else {
      onSignInClick();
    }
  };

  const handleDemoClick = () => {
    if (isAuthenticated && onBackToConsoleClick) {
      onBackToConsoleClick();
    } else {
      onBookDemoClick();
    }
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="bg-[#F8FAFC] text-slate-900 font-sans min-h-screen selection:bg-blue-100 selection:text-blue-900">
      
      {/* 1. Header/Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <TenderFlowLogo />
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors">Process</a>
            <a href="#benefits" className="text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors">Benefits</a>
            <a href="#security" className="text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors">Security</a>
            <a href="#pricing" className="text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors">Pricing</a>
            <a href="#faq" className="text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <button 
                onClick={onBackToConsoleClick}
                className="text-xs font-extrabold bg-[#2563EB] hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                Go to Workspace <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <>
                <button 
                  onClick={onSignInClick}
                  className="text-xs font-bold text-slate-700 hover:text-slate-950 px-4 py-2 hover:bg-slate-50 rounded-xl transition-all"
                >
                  Sign In
                </button>
                <button 
                  onClick={onSignInClick} // Clicking free trial also launches AuthGate login/signup
                  className="text-xs font-bold bg-[#0F172A] hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl transition-all shadow-sm"
                >
                  Start Free Trial
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative pt-12 pb-20 md:py-24 overflow-hidden border-b border-slate-200">
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0f172a_1.2px,transparent_1.2px)] [background-size:16px_16px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column Text & CTAs */}
            <div className="lg:col-span-6 space-y-6 text-left">
              {/* Promo badge */}
              <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-150 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" /> Next-Gen Procurement Engine
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-[46px] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                Win More Tenders <br />
                <span className="text-[#2563EB]">With Less Effort</span>
              </h1>
              
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                TenderFlow helps your team discover opportunities, analyze requirements, manage compliance, collaborate on proposals, and prepare professional tender submissions from one secure platform.
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" /> B-BBEE Level 1 Compliant
                </span>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Lock className="h-4 w-4 text-emerald-500" /> AES-256 Cloud Vault
                </span>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Landmark className="h-4 w-4 text-emerald-500" /> SARS-Status Auto-Sync
                </span>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4">
                <button
                  onClick={handleTrialClick}
                  className="bg-[#2563EB] hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md shadow-blue-200 text-sm flex items-center justify-center gap-2 group cursor-pointer"
                >
                  {isAuthenticated ? "Go to Console Workspace" : "Start Free Trial"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={handleDemoClick}
                  className="bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 font-bold py-3 px-6 rounded-xl border border-slate-300 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  Book a Demo
                </button>
              </div>
            </div>

            {/* Right Column Polished Dashboard Interactive Mockup */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none bg-slate-900/5 rounded-3xl p-3 border border-slate-200/60 shadow-xl">
                
                {/* Mockup Frame Header */}
                <div className="bg-white rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden flex flex-col">
                  <div className="bg-slate-950 text-white px-4 py-3 flex items-center justify-between border-b border-slate-900">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full opacity-70" />
                      <div className="w-3 h-3 bg-yellow-500 rounded-full opacity-70" />
                      <div className="w-3 h-3 bg-emerald-500 rounded-full opacity-70" />
                      <span className="text-[10px] text-slate-400 font-mono ml-2">portal.tenderflow.co.za</span>
                    </div>
                    <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-bold px-2 py-0.5 rounded border border-emerald-500/30 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" /> SECURED
                    </span>
                  </div>

                  {/* Inside Mockup Navigation */}
                  <div className="flex border-b border-slate-100 bg-slate-50 px-4 pt-2.5 gap-2 select-none">
                    <button 
                      onClick={() => setDemoActiveSection("rfp")}
                      className={`px-3 pb-2 text-[11px] font-bold transition-all border-b-2 ${
                        demoActiveSection === "rfp" 
                          ? "border-blue-600 text-blue-600" 
                          : "border-transparent text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      Tender Scanner
                    </button>
                    <button 
                      onClick={() => setDemoActiveSection("draft")}
                      className={`px-3 pb-2 text-[11px] font-bold transition-all border-b-2 ${
                        demoActiveSection === "draft" 
                          ? "border-blue-600 text-blue-600" 
                          : "border-transparent text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      Proposal AI Workshop
                    </button>
                    <button 
                      onClick={() => setDemoActiveSection("compliance")}
                      className={`px-3 pb-2 text-[11px] font-bold transition-all border-b-2 ${
                        demoActiveSection === "compliance" 
                          ? "border-blue-600 text-blue-600" 
                          : "border-transparent text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      Compliance Guard
                    </button>
                  </div>

                  {/* Interactive content area */}
                  <div className="p-4 min-h-[290px] bg-white flex flex-col justify-between">
                    
                    {/* View 1: RFP Discovery */}
                    {demoActiveSection === "rfp" && (
                      <div className="space-y-3.5 animate-fadeIn">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Matched National RFPs</span>
                          <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md font-bold">18 Matched Today</span>
                        </div>

                        {/* Tender Item 1 */}
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-start justify-between gap-3 shadow-xs hover:border-slate-300/85 transition-all">
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-bold bg-slate-900 text-white px-1.5 py-0.5 rounded">RFP-990-2026</span>
                              <span className="text-[9px] font-bold text-emerald-600 flex items-center gap-0.5">
                                <Award className="h-3 w-3" /> 94% Fit Score
                              </span>
                            </div>
                            <h4 className="text-[11.5px] font-extrabold text-slate-900 leading-tight truncate">Municipal Hybrid Solar System Infrastructure Installation</h4>
                            <p className="text-[10px] text-slate-500">Manguang Municipality • Pretoria HQ</p>
                          </div>
                          <span className="text-[10px] font-bold text-slate-800 shrink-0 bg-slate-200/60 px-2 py-0.5 rounded-md">R12,500,000</span>
                        </div>

                        {/* Tender Item 2 */}
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-start justify-between gap-3 shadow-xs opacity-75">
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-bold bg-slate-900 text-white px-1.5 py-0.5 rounded">AD-TRE-2026</span>
                              <span className="text-[9px] font-bold text-emerald-600 flex items-center gap-0.5">
                                <Award className="h-3 w-3" /> 88% Fit Score
                              </span>
                            </div>
                            <h4 className="text-[11.5px] font-extrabold text-slate-900 leading-tight truncate">Active Directory Modernization & Zero Trust Audit</h4>
                            <p className="text-[10px] text-slate-500">Gauteng Treasury Department</p>
                          </div>
                          <span className="text-[10px] font-bold text-slate-800 shrink-0 bg-slate-200/60 px-2 py-0.5 rounded-md">R4,100,000</span>
                        </div>

                        {/* Action status bar */}
                        <div className="text-[10px] text-slate-400 font-semibold italic flex items-center gap-1 bg-blue-50/40 p-2 rounded-lg">
                          <Sparkles className="h-3.5 w-3.5 text-blue-600" /> AI automatically monitoring 42 government gazettes in real time.
                        </div>
                      </div>
                    )}

                    {/* View 2: Proposal Generator */}
                    {demoActiveSection === "draft" && (
                      <div className="space-y-3.5 animate-fadeIn">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest font-mono">Core Section Compiler</span>
                          <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> Auto-syncing Company Knowledge
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div className="text-[10px] font-bold text-slate-700 bg-slate-100 p-2 rounded-md font-mono border-l-2 border-blue-600">
                            Prompt: "Draft Executive Summary mapping our Level 1 B-BBEE contributor status to Bloemfontein smart-grid project..."
                          </div>

                          <div className="border border-slate-200 p-2.5 rounded-lg bg-slate-50 text-[10.5px] leading-relaxed text-slate-700 font-serif h-28 overflow-y-auto">
                            <strong>1. Executive Mobilization Philosophy</strong><br />
                            TenderFlow is honored to submit this strategic proposal to Manguang Metropolitan Municipality. As a certified Level 1 B-BBEE Contributor, our implementation methodology focuses on joint resource mobilization, local community labor development, and immediate deployment of pre-validated municipal telemetry systems...
                          </div>
                        </div>

                        {/* Quick feedback action */}
                        <div className="flex justify-between items-center text-[10px] bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                          <span className="text-slate-500 font-bold">1,240 tokens generated</span>
                          <button className="text-blue-600 font-extrabold hover:underline flex items-center gap-0.5">
                            Copy Draft <ArrowUpRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* View 3: Compliance Checker */}
                    {demoActiveSection === "compliance" && (
                      <div className="space-y-3.5 animate-fadeIn">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">SLA Compliance Checklist</span>
                          <span className="text-[10.5px] font-bold text-emerald-600">100% SECURE & AUDITED</span>
                        </div>

                        {/* Compliance items */}
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs">
                            <span className="font-semibold text-slate-700 flex items-center gap-2">
                              <Check className="h-4 w-4 text-emerald-500 shrink-0" /> SARS Corporate Tax PIN Verified
                            </span>
                            <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">Active</span>
                          </div>

                          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs">
                            <span className="font-semibold text-slate-700 flex items-center gap-2">
                              <Check className="h-4 w-4 text-emerald-500 shrink-0" /> B-BBEE Contributor Status Affidavit
                            </span>
                            <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">Level 1</span>
                          </div>

                          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs">
                            <span className="font-semibold text-slate-700 flex items-center gap-2">
                              <Check className="h-4 w-4 text-emerald-500 shrink-0" /> COIDA Letter of Good Standing
                            </span>
                            <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">Current</span>
                          </div>
                        </div>

                        <div className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 p-2 rounded-lg border border-emerald-100 flex items-center gap-1.5">
                          <ShieldCheck className="h-4 w-4 shrink-0" /> All core proposal gatekeeping thresholds satisfied. Zero compliance risk flagged.
                        </div>
                      </div>
                    )}

                  </div>
                </div>

                {/* Ambient background visual accents */}
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-blue-150 rounded-2xl -z-10 animate-pulse" />
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-emerald-100 rounded-full -z-10 opacity-70" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Core Features Section */}
      <section id="features" className="py-20 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4 max-w-3xl mx-auto">
            <span className="text-[11px] font-extrabold text-[#2563EB] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
              Platform Capabilities
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              An End-to-End Enterprise Tender Console
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              Say goodbye to scattered folders, manually tracking deadlines on whiteboards, and compiling proposal text from scratch. TenderFlow automates the core bottlenecks of corporate bidding.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: "feat-1",
                icon: Search,
                title: "Tender Discovery",
                description: "Smart algorithmic crawling of national gazettes, enterprise portals, and municipal listings to matching sector RFPs instantly."
              },
              {
                id: "feat-2",
                icon: FileText,
                title: "Proposal Generator",
                description: "Accelerate writing workflows. Leverage stored corporate data to instantly compile compliant, targeted bid responses."
              },
              {
                id: "feat-3",
                icon: ShieldCheck,
                title: "Compliance Checker",
                description: "Instantly check bids against statutory mandates like SARS tax pin clearance, B-BBEE status, and municipal directives."
              },
              {
                id: "feat-4",
                icon: Database,
                title: "Company Knowledge Base",
                description: "Secure, central lockbox storing your services, past projects, key executive CVs, certifications, and historical RFP submissions."
              },
              {
                id: "feat-5",
                icon: Sparkles,
                title: "AI Tender Analysis",
                description: "Deconstruct complex tender PDFs into clean, granular task breakdowns, mandatory deliverables, and Joint Venture prerequisites."
              },
              {
                id: "feat-6",
                icon: Clock,
                title: "Deadline Tracking",
                description: "Stay ahead of critical dates. Active notification countdowns and automated scheduling reminders for mandatory briefings."
              },
              {
                id: "feat-7",
                icon: Users,
                title: "Team Collaboration",
                description: "Assign sections, request statutory updates, and draft deliverables collaboratively inside a secure team workflow."
              },
              {
                id: "feat-8",
                icon: FolderOpen,
                title: "Document Vault",
                description: "Upload, store, and manage statutory credentials. Receive instant alerts before certificates of Good Standing expire."
              },
              {
                id: "feat-9",
                icon: Bell,
                title: "Smart Notifications",
                description: "Real-time alerts whenever new procurement criteria match your pre-configured capabilities or statutory profiles."
              },
              {
                id: "feat-10",
                icon: Award,
                title: "Tender Match Score",
                description: "An intelligent feasibility percentage index. Quickly assess company-to-RFP fit based on experience value limits."
              },
              {
                id: "feat-11",
                icon: BarChart3,
                title: "Reporting Dashboard",
                description: "Complete operational visibility into current active bids, winning metrics, compliance history, and overall team performance."
              },
              {
                id: "feat-12",
                icon: Landmark,
                title: "Enterprise Interoperability",
                description: "Designed for scaling into Procurement Management, Contract Lifecycles, and Supplier Portals without ever needing a rebrand."
              }
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.id} className="bg-slate-50 p-6 rounded-2xl border border-slate-200/65 shadow-sm text-left hover:shadow-md hover:border-slate-300 hover:bg-white transition-all space-y-3">
                  <div className="bg-blue-50 w-10 h-10 rounded-xl flex items-center justify-center border border-blue-100">
                    <Icon className="h-5 w-5 text-[#2563EB]" />
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-950">{feature.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. How It Works Section */}
      <section id="how-it-works" className="py-20 bg-[#F8FAFC] border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          
          <div className="space-y-4 max-w-3xl mx-auto">
            <span className="text-[11px] font-extrabold text-[#10B981] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">
              Seamless Process
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Connected Procurement Workflows
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              A precise, high-integrity system designed for corporate bidding success. No guess-work, no loose spreadsheets, just pure execution.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            
            {/* Connected horizontal visual bars for desktop */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-12 hidden md:block -z-10" />

            {[
              {
                step: "01",
                title: "Ingest & Discover",
                subtitle: "Automated Scraping & Ingestion",
                desc: "We scan public databases and private tenders, matching opportunities directly with your company's core services."
              },
              {
                step: "02",
                title: "Assess & Score",
                subtitle: "Tender Match Feasibility",
                desc: "TenderFlow deconstructs the RFP PDF and calculates your match score based on historical project scale values."
              },
              {
                step: "03",
                title: "Optimize & Draft",
                subtitle: "Intelligent Proposal Assembly",
                desc: "Generate compliant, professional proposal sections pulling pre-audited text fragments from your secure Vault."
              },
              {
                step: "04",
                title: "Secure & Submit",
                subtitle: "Compliance SLA Clearance",
                desc: "Verify all statutory files (SARS, COIDA, B-BBEE) are valid and ready. Compile the submission package with zero administrative risk."
              }
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-left relative space-y-4">
                <span className="absolute -top-5 right-4 text-4xl font-black text-slate-100 font-mono select-none">
                  {step.step}
                </span>
                <div className="bg-[#0F172A] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs">
                  {idx + 1}
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{step.subtitle}</h4>
                  <h3 className="text-sm font-extrabold text-slate-900">{step.title}</h3>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* 5. Benefits Section */}
      <section id="benefits" className="py-20 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-[11px] font-extrabold text-[#2563EB] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
                Quantifiable Benefits
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Built to Scale Your Bidding Velocity
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Enterprise bids fail due to tiny administrative errors, missing files, or slow draft assembly. TenderFlow acts as a compliance force-multiplier, driving speed and absolute precision.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  {
                    title: "3x Operational Velocity",
                    desc: "Assemble comprehensive, compliant, sector-specific proposal texts in a fraction of the time."
                  },
                  {
                    title: "99.9% Compliance SLA Guarantee",
                    desc: "Never get disqualified at the preliminary gatekeeping stage. Automatic statutory check guarantees absolute alignment."
                  },
                  {
                    title: "Secure Corporate Memory Lock",
                    desc: "Insulate your company against executive turn-over. Historical proposals and knowledge assets remain locked safely inside your private server."
                  }
                ].map((benefit, idx) => (
                  <div key={idx} className="flex gap-3.5">
                    <div className="bg-emerald-50 border border-emerald-100 rounded-full p-1.5 shrink-0 h-8 w-8 flex items-center justify-center mt-0.5">
                      <Check className="h-4.5 w-4.5 text-emerald-600" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-extrabold text-slate-900">{benefit.title}</h4>
                      <p className="text-slate-500 text-xs leading-normal">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual statistics grid / metric box */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0F172A] text-white p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-lg">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Average Win Rate Increase</span>
                <div>
                  <h3 className="text-4xl font-extrabold text-emerald-400 font-mono tracking-tight">+42%</h3>
                  <p className="text-slate-400 text-[10px] mt-1 leading-snug">Observed win-rate gain across general contractors in their first 6 months.</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-sm">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Saves Administrative Overhead</span>
                <div>
                  <h3 className="text-4xl font-extrabold text-slate-900 font-mono tracking-tight">18 hrs</h3>
                  <p className="text-slate-500 text-[10px] mt-1 leading-snug">Average time saved per bid response on compilation, compliance, and formatting.</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-sm col-span-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">SLA Risk Reduction Index</span>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-3xl font-extrabold text-slate-900 font-mono tracking-tight">Zero-disqualification</h3>
                    <p className="text-slate-500 text-[10px] mt-1 leading-snug">Administrative failure drops to zero once compliance automation locks active files.</p>
                  </div>
                  <div className="bg-[#2563EB] text-white px-3.5 py-2.5 rounded-xl text-center shadow-md">
                    <span className="text-2xl font-black font-mono">0%</span>
                    <p className="text-[8px] uppercase tracking-wider font-bold">Failure SLA</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Security Section */}
      <section id="security" className="py-20 bg-slate-950 text-white scroll-mt-16 overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#ffffff_1.2px,transparent_1.2px)] [background-size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-3.5 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase">
                <Lock className="h-3.5 w-3.5" /> High Integrity Security Standard
              </span>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl leading-tight">
                Military-Grade Data Fortress
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Tenders deal with sensitive pricing data, secret capabilities, and proprietary company profiles. Our security posture is designed to insulate your intellectual properties.
              </p>

              <div className="space-y-4.5 pt-2">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <h4 className="font-bold text-white">Full AES-256 Data Encryption</h4>
                    <p className="text-slate-400 text-xs">All proposal text, uploaded statutory documents, and credentials are encrypted at rest and in transit.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <h4 className="font-bold text-white">Strict Governance Audit Trails</h4>
                    <p className="text-slate-400 text-xs">Immutable system operation logs track every download, delete, and AI prompt request with active IP address recording.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <h4 className="font-bold text-white">Isolated Private Workspace Tenant</h4>
                    <p className="text-slate-400 text-xs">Your corporate knowledge base is completely ring-fenced, ensuring your trade secrets are never shared or leaked.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Animated security matrix view */}
            <div className="lg:col-span-7">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4.5 shadow-2xl relative">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">TenderFlow Shield Governance Ledger</span>
                  <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30">AES_256 ACTIVE</span>
                </div>

                <div className="space-y-3 font-mono text-[10.5px]">
                  <div className="p-2.5 bg-slate-950/70 border border-slate-800/80 rounded-lg flex justify-between items-center text-slate-300">
                    <span className="text-slate-400 truncate max-w-xs">[SYS_AUDIT] Auth success token issued: Thabo Molefe</span>
                    <span className="text-emerald-400 shrink-0 font-semibold">[VERIFIED] 197.185.101.4</span>
                  </div>

                  <div className="p-2.5 bg-slate-950/70 border border-slate-800/80 rounded-lg flex justify-between items-center text-slate-300">
                    <span className="text-slate-400 truncate max-w-xs">[DATA_LOCK] Loaded tax clearance pin: SARS Active Status Check</span>
                    <span className="text-emerald-400 shrink-0 font-semibold">[VERIFIED] Decrypted OK</span>
                  </div>

                  <div className="p-2.5 bg-slate-950/70 border border-slate-800/80 rounded-lg flex justify-between items-center text-slate-300">
                    <span className="text-slate-400 truncate max-w-xs">[VAULT_ACCESS] Downloaded statutory PDF: B-BBEE Contributor Status</span>
                    <span className="text-emerald-400 shrink-0 font-semibold">[VERIFIED] Audit Tracked</span>
                  </div>

                  <div className="p-2.5 bg-slate-950/70 border border-slate-800/80 rounded-lg flex justify-between items-center text-slate-300 opacity-60">
                    <span className="text-slate-400 truncate max-w-xs">[SYS_BACKUP] Completed encrypted daily mirror sync: US-East-2</span>
                    <span className="text-emerald-400 shrink-0 font-semibold">[VERIFIED] Mirror Pass</span>
                  </div>
                </div>

                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 font-sans"><Landmark className="h-4 w-4 text-emerald-500" /> SITA & Government standards certified.</span>
                  <span className="font-sans font-bold text-white hover:underline cursor-pointer">Read Trust Statement →</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials (Placeholder) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4 max-w-3xl mx-auto">
            <span className="text-[11px] font-extrabold text-[#2563EB] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
              Success Stories
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Trusted By Leading Government Contractors
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              See how companies across construction, engineering, IT, and municipal services have scaled their revenue streams.
            </p>

            {/* Sector Tabs switcher */}
            <div className="flex justify-center gap-2 pt-4">
              {[
                { id: "it", name: "Information Technology" },
                { id: "engineering", name: "Professional Engineering" },
                { id: "construction", name: "Construction & Logistics" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTestimonialTab(tab.id as any)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                    activeTestimonialTab === tab.id
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 text-left max-w-5xl mx-auto">
            
            {activeTestimonialTab === "it" && (
              <>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4 flex flex-col justify-between hover:bg-white hover:shadow-md transition-all">
                  <div className="space-y-3">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />)}
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                      "As a SaaS technology integrator, compiling compliant proposals for the Gauteng Treasury used to take us up to 4 days of manual file pulling. TenderFlow let us instantly assemble past project credentials and SARS Pin clearances in seconds. Our last AD audit submission was flawless and completed 2 weeks ahead of time."
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-extrabold text-sm flex items-center justify-center">
                      TM
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">Thabo Molefe</h4>
                      <p className="text-[10px] text-slate-500">Lead Systems Architect, TenderForce (Pty) Ltd</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4 flex flex-col justify-between hover:bg-white hover:shadow-md transition-all">
                  <div className="space-y-3">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />)}
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                      "The proposal generator saves us at least 15 hours per bid. It ensures that our technical certifications are kept secure, audited, and automatically aligned with the latest municipal bid prerequisites."
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-10 h-10 rounded-full bg-slate-800 text-white font-extrabold text-sm flex items-center justify-center">
                      ER
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">Elena Rostova</h4>
                      <p className="text-[10px] text-slate-500">Head of Project Delivery, CyberGrid SA</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTestimonialTab === "engineering" && (
              <>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4 flex flex-col justify-between hover:bg-white hover:shadow-md transition-all col-span-2 max-w-2xl mx-auto">
                  <div className="space-y-3">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />)}
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                      "Managing multidisciplinary bids for clean-water infrastructure involves complex joint-ventures and strict engineering board certifications. TenderFlow acts as an expert digital advisor—checking each PDF against SARS tax thresholds, professional indemnity mandates, and local participation goals."
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-extrabold text-sm flex items-center justify-center">
                      KN
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">Kabelo Ndlovu</h4>
                      <p className="text-[10px] text-slate-500">Managing Partner, Apex Municipal Infrastructure Consultants</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTestimonialTab === "construction" && (
              <>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4 flex flex-col justify-between hover:bg-white hover:shadow-md transition-all col-span-2 max-w-2xl mx-auto">
                  <div className="space-y-3">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />)}
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                      "Missing a mandatory site briefing used to disqualify our construction logistics bids instantly. TenderFlow's integrated deadline tracker and active notification suite automatically alert us weeks in advance, ensuring our bidding workflow remains structured and highly competitive."
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-extrabold text-sm flex items-center justify-center">
                      FB
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">Francois Botha</h4>
                      <p className="text-[10px] text-slate-500">Director of Operations, JHB Civils & Infrastructure</p>
                    </div>
                  </div>
                </div>
              </>
            )}

          </div>

        </div>
      </section>

      {/* 8. Pricing Section (Placeholder) */}
      <section id="pricing" className="py-20 bg-slate-50 border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4 max-w-3xl mx-auto">
            <span className="text-[11px] font-extrabold text-[#2563EB] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
              Transparent Pricing
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Scalable Plans For Any Bid Capacity
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              Whether you are a local consulting agency or a major multinational contractor, TenderFlow fits your operational scope.
            </p>

            {/* Annual Billing Switcher */}
            <div className="flex items-center justify-center gap-3 pt-4 select-none">
              <span className={`text-xs font-bold ${billingFrequency === "monthly" ? "text-slate-900" : "text-slate-400"}`}>Monthly</span>
              <button 
                onClick={() => setBillingFrequency(billingFrequency === "monthly" ? "annually" : "monthly")}
                className="w-12 h-6.5 bg-slate-900 rounded-full p-1 relative transition-colors cursor-pointer"
              >
                <div className={`w-4.5 h-4.5 bg-white rounded-full shadow-md transition-transform ${billingFrequency === "annually" ? "translate-x-5.5" : ""}`} />
              </button>
              <span className={`text-xs font-bold flex items-center gap-1.5 ${billingFrequency === "annually" ? "text-slate-900" : "text-slate-400"}`}>
                Annually <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded">Save 20%</span>
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
            
            {/* Tier 1: Professional */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between hover:border-slate-350 transition-all text-left">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-slate-900">Professional</h3>
                  <p className="text-slate-400 text-xs">For small consulting agencies & contractors.</p>
                </div>

                <div className="py-2">
                  <span className="text-3xl font-black text-slate-950 font-mono">
                    {billingFrequency === "annually" ? "R2,990" : "R3,750"}
                  </span>
                  <span className="text-slate-500 text-xs font-semibold"> / month</span>
                  {billingFrequency === "annually" && <p className="text-[10px] text-emerald-600 font-bold mt-1">Billed annually (Save R9,120/yr)</p>}
                </div>

                <div className="space-y-3 pt-2">
                  {[
                    "3 Active Bid Campaigns",
                    "Up to 5 Users Seats",
                    "AI Executive Summary Builder",
                    "Company Profile Knowledge base",
                    "15 SARS Tax Pin Checks / mo",
                    "SLA Deadline Alerts Dashboard",
                    "Document Vault Storage (2GB)"
                  ].map((feat, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-slate-600">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleTrialClick}
                className="w-full mt-6 py-2.5 border border-slate-300 hover:border-slate-800 text-slate-700 hover:text-slate-900 font-bold rounded-xl transition-all text-xs flex items-center justify-center gap-1 cursor-pointer"
              >
                Start Professional Trial
              </button>
            </div>

            {/* Tier 2: Enterprise (Best Value) */}
            <div className="bg-white p-8 rounded-3xl border-2 border-[#2563EB] shadow-md space-y-6 flex flex-col justify-between hover:shadow-lg transition-all text-left relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#2563EB] text-white text-[9px] font-black tracking-widest px-4 py-1 rounded-full uppercase">
                RECOMMENDED
              </div>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                    Enterprise <Sparkles className="h-4.5 w-4.5 text-[#2563EB]" />
                  </h3>
                  <p className="text-slate-400 text-xs">For established contractors & companies.</p>
                </div>

                <div className="py-2">
                  <span className="text-3xl font-black text-slate-950 font-mono">
                    {billingFrequency === "annually" ? "R7,500" : "R9,350"}
                  </span>
                  <span className="text-slate-500 text-xs font-semibold"> / month</span>
                  {billingFrequency === "annually" && <p className="text-[10px] text-emerald-600 font-bold mt-1">Billed annually (Save R22,200/yr)</p>}
                </div>

                <div className="space-y-3 pt-2">
                  {[
                    "Unlimited Active Bid Campaigns",
                    "Up to 25 Users Seats",
                    "Full Suite Proposal Writing AI",
                    "National GAZETTE automated matching",
                    "Unlimited Statutory Compliance Checks",
                    "COIDA & B-BBEE Auto-Expiry Warnings",
                    "Dedicated Security Log Audit Trails",
                    "Shared Knowledge base Workspace",
                    "Document Vault Storage (10GB)",
                    "Priority Co-Pilot API Access"
                  ].map((feat, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-slate-700 font-semibold">
                      <Check className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleTrialClick}
                className="w-full mt-6 py-3 bg-[#2563EB] hover:bg-blue-700 text-white font-bold rounded-xl transition-all text-xs flex items-center justify-center gap-1.5 shadow-md shadow-blue-200 cursor-pointer"
              >
                Start Enterprise Trial <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Tier 3: Custom Partner */}
            <div className="bg-[#0F172A] text-white p-8 rounded-3xl border border-slate-800 shadow-sm space-y-6 flex flex-col justify-between hover:border-slate-700 transition-all text-left">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-white">Custom Partner</h3>
                  <p className="text-slate-400 text-xs">For multi-national groups & state entities.</p>
                </div>

                <div className="py-2">
                  <span className="text-3xl font-black text-white font-mono">Custom Quote</span>
                  <p className="text-[10px] text-slate-400 font-bold mt-1">Contact for dedicated service terms</p>
                </div>

                <div className="space-y-3 pt-2">
                  {[
                    "Unlimited User Licenses",
                    "Dedicated Virtual Private Cloud Server",
                    "Custom ERP Database Integrations",
                    "Custom fine-tuned LLM Model tenant",
                    "Enterprise Contract Lifecycle Management",
                    "Manual Procurement Portal Mapping",
                    "24/7 Dedicated Account Engineer SLA",
                    "Bi-annual compliance reviews"
                  ].map((feat, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-slate-300">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleDemoClick}
                className="w-full mt-6 py-2.5 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-xl transition-all text-xs flex items-center justify-center gap-1 cursor-pointer"
              >
                Contact Sales Office
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 9. Frequently Asked Questions Section */}
      <section id="faq" className="py-20 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4">
            <span className="text-[11px] font-extrabold text-[#2563EB] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
              Information Desk
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-sm">
              Answering key operational inquiries regarding security, compliance checks, and licensing parameters.
            </p>
          </div>

          <div className="space-y-3.5 text-left">
            {[
              {
                q: "Is our proprietary company data isolated and secure from other tenants?",
                a: "Absolutely. TenderFlow utilizes physically isolated database schemas for each enterprise client. Your past projects, executive CVs, financial pricing spreadsheets, and raw bid draft data are encrypted with dedicated KMS keys and are never used to train global AI models."
              },
              {
                q: "How does the SARS compliance check sync with the tax gateway?",
                a: "TenderFlow integrates a secure API channel connecting to pre-approved government regulatory systems. It automatically cross-references your stored corporate tax PIN to verify status is active, compliant, and ready for tender scoring."
              },
              {
                q: "Can we expand the system into Contract Management or Supplier Portals later?",
                a: "Yes. TenderFlow is built on a scalable, modular microservice architecture. You can transition smoothly into Procurement management, Supplier relationship gates, and Contract Lifecycles without any core code rebuild or rebranding constraints."
              },
              {
                q: "How does the AI Tender Match Score estimate our feasibility?",
                a: "The engine runs a comparative vector search mapping the deliverables outlined in the RFP against your historical projects, key staff credentials, and B-BBEE targets. If the required value limits exceed your registered capabilities, the system flags the risk and estimates actual fit viability."
              },
              {
                q: "Does the system support Joint Venture (JV) bid assembly?",
                a: "Yes. The Enterprise plan allows you to provision guest seats for joint-venture partner entities. You can temporarily merge compliance document vaults to verify the collective compliance score before final submission compilation."
              }
            ].map((faq, idx) => (
              <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 hover:bg-white transition-all">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-900 text-sm focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`h-4.5 w-4.5 text-slate-400 shrink-0 transition-transform duration-300 ${activeFaq === idx ? "rotate-180" : ""}`} />
                </button>
                
                <div 
                  className={`transition-all duration-300 overflow-hidden ${
                    activeFaq === idx ? "max-h-40 border-t border-slate-200/80" : "max-h-0"
                  }`}
                >
                  <div className="p-5 text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. Call to Action (CTA) Section */}
      <section className="py-20 bg-slate-900 text-white border-t border-slate-950 relative overflow-hidden">
        {/* Subtle decorative vector mesh */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#2563eb_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center space-y-8">
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Win More Tenders. Work Smarter.
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Equip your proposal teams with the modern AI intelligence engine trusted by leading government suppliers, engineering conglomerates, and technical consultants.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3.5 max-w-md mx-auto pt-4">
            <button
              onClick={handleTrialClick}
              className="bg-[#2563EB] hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              Start Free Trial <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={handleDemoClick}
              className="bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white font-bold py-3 px-6 rounded-xl border border-slate-700 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              Book a Custom Demo
            </button>
          </div>

          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            No Credit Card Required • Instant Setup • Certified Level 1 B-BBEE
          </p>
        </div>
      </section>

      {/* 11. Footer Section */}
      <footer className="bg-slate-950 text-slate-500 text-xs border-t border-slate-900 py-12 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-slate-900 pb-12">
          
          <div className="col-span-2 space-y-4 text-left">
            <TenderFlowLogo isMonochrome={true} />
            <p className="text-slate-400 text-xs leading-relaxed max-w-xs mt-2">
              The premier SaaS Proposal Intelligence and Compliance automation lockbox for enterprise contractors, consultants, and municipal suppliers.
            </p>
            <div className="flex gap-4 pt-2 text-[10px] font-bold text-slate-400">
              <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-emerald-400" /> AES-256</span>
              <span className="flex items-center gap-1"><Lock className="h-4 w-4 text-emerald-400" /> ISO/IEC 27001</span>
              <span className="flex items-center gap-1"><Landmark className="h-4 w-4 text-emerald-400" /> SITA ISO</span>
            </div>
          </div>

          <div className="space-y-3 text-left">
            <h4 className="text-[10px] font-black uppercase tracking-wider text-white">Solutions</h4>
            <div className="flex flex-col gap-2 text-xs">
              <a href="#features" className="hover:text-white transition-colors">Tender Discovery Hub</a>
              <a href="#features" className="hover:text-white transition-colors">Proposal Writing AI</a>
              <a href="#features" className="hover:text-white transition-colors">Compliance Verification</a>
              <a href="#features" className="hover:text-white transition-colors">Corporate Vaults</a>
            </div>
          </div>

          <div className="space-y-3 text-left">
            <h4 className="text-[10px] font-black uppercase tracking-wider text-white">Company</h4>
            <div className="flex flex-col gap-2 text-xs">
              <a href="#benefits" className="hover:text-white transition-colors">Benefits Portfolio</a>
              <a href="#security" className="hover:text-white transition-colors">Security Governance</a>
              <a href="#pricing" className="hover:text-white transition-colors">Subscription Plans</a>
              <a href="#faq" className="hover:text-white transition-colors">Information Desk</a>
            </div>
          </div>

          <div className="space-y-3 text-left">
            <h4 className="text-[10px] font-black uppercase tracking-wider text-white">Regulatory</h4>
            <div className="flex flex-col gap-2 text-xs">
              <span className="text-slate-400">SARS SLA Compliant</span>
              <span className="text-slate-400">B-BBEE Level 1 Contributor</span>
              <span className="text-slate-400">COIDA Compliant</span>
              <span className="text-slate-400">mSCOA Framework Ready</span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] font-bold">
          <p>© 2026 TenderFlow. All rights reserved. Encrypted Cloud Storage.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Data Privacy Charter</a>
            <a href="#" className="hover:text-white transition-colors">Corporate Governance</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
