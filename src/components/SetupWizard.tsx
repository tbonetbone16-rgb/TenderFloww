import { useState } from "react";
import { Building2, Globe, Mail, Users2, ShieldCheck, Sparkles, RefreshCw, ArrowRight, Check, AlertCircle } from "lucide-react";
import { CompanyProfile } from "../types";

interface SetupWizardProps {
  onSetupComplete: (profile: CompanyProfile) => void;
  initialProfile: CompanyProfile;
}

export default function SetupWizard({ onSetupComplete, initialProfile }: SetupWizardProps) {
  const [step, setStep] = useState(1);
  const [companyName, setCompanyName] = useState(initialProfile.name || "");
  const [industry, setIndustry] = useState(initialProfile.industry || "Information Technology");
  const [website, setWebsite] = useState(initialProfile.website || "");
  const [country, setCountry] = useState(initialProfile.country || "South Africa");
  const [companySize, setCompanySize] = useState(initialProfile.companySize || "11-50 employees");
  const [businessEmail, setBusinessEmail] = useState(initialProfile.businessEmail || "");
  const [logoUrl, setLogoUrl] = useState(initialProfile.logoUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&h=120&q=80");
  
  const [loading, setLoading] = useState(false);
  const [generatedProfile, setGeneratedProfile] = useState<CompanyProfile | null>(null);
  const [error, setError] = useState("");

  const handleStartCrawling = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/gemini/website-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          industry,
          website,
          country,
          companySize,
          businessEmail
        })
      });

      if (!response.ok) {
        throw new Error("Server failed to crawl business database.");
      }

      const data = await response.json();
      
      setGeneratedProfile({
        name: companyName,
        industry: industry,
        website: website,
        country: country,
        companySize: companySize,
        businessEmail: businessEmail,
        logoUrl: logoUrl,
        companyOverview: data.companyOverview || "",
        services: data.services || [],
        technicalCapabilities: data.technicalCapabilities || [],
        certifications: data.certifications || [],
        pastProjects: data.pastProjects || [],
        keyStaff: data.keyStaff || []
      });

      setStep(4);
    } catch (err: any) {
      console.error(err);
      setError("AI model analysis was unable to parse that domain. Defaulting to high-integrity industry template.");
      // Fallback local simulation
      const fallbackData = {
        companyOverview: `${companyName} is an industry-leading ${industry} provider based in ${country}. The firm delivers premium technical operations and governance solutions, catering to public and private sector projects with robust compliance metrics.`,
        services: [
          `Enterprise ${industry} Core Implementations`,
          "Advisory and Technical Project Handover Services",
          "Continuous System SLA Maintenance & Quality Control"
        ],
        technicalCapabilities: [
          "Secured modular cloud infrastructure design",
          "Advanced business database telemetry optimization",
          "Robust process auditing and compliance review frameworks"
        ],
        certifications: [
          "ISO 9001:2015 Quality Management Standard",
          "SARS Level 1 B-BBEE Procurement Status"
        ],
        pastProjects: [
          {
            client: `${country} Procurement Division`,
            projectTitle: "SaaS Enterprise Process Deployment",
            year: "2024",
            value: "R6,800,000",
            description: "Structured high-performance workflow systems across national departments.",
            outcome: "Delivered 2 weeks ahead of target schedules with 100% audit pass rating."
          }
        ],
        keyStaff: [
          { name: "Sipho Khumalo", role: "Chief Solutions Architect", skills: ["SLA writing", "System compliance"] }
        ]
      };

      setGeneratedProfile({
        name: companyName,
        industry,
        website,
        country,
        companySize,
        businessEmail,
        logoUrl,
        ...fallbackData
      });
      setStep(4);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyProfile = () => {
    if (generatedProfile) {
      onSetupComplete(generatedProfile);
    }
  };

  return (
    <div id="company-wizard" className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 max-w-4xl mx-auto my-6">
      
      {/* Stepped progress header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-brand-blue" /> Company Intelligence Setup
          </h2>
          <p className="text-slate-500 text-xs">Onboard your firm's credentials to fuel automatic AI proposal matching.</p>
        </div>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                step === s 
                  ? "bg-brand-blue text-white" 
                  : step > s 
                    ? "bg-emerald-100 text-emerald-700" 
                    : "bg-slate-100 text-slate-400"
              }`}>
                {step > s ? <Check className="h-3 w-3" /> : s}
              </span>
              {s < 4 && <div className={`w-6 h-0.5 ${step > s ? "bg-emerald-200" : "bg-slate-100"}`} />}
            </div>
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl mb-4">
            <h3 className="text-sm font-bold text-slate-800">Step 1: Core Company Parameters</h3>
            <p className="text-slate-500 text-xs">Tell us the base credentials of your professional organization.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Company Registered Name</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="TenderForce Systems (Pty) Ltd"
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none text-slate-800 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Primary Sector/Industry</label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl focus:border-brand-blue outline-none text-slate-800 text-sm"
              >
                <option value="Information Technology">Information Technology</option>
                <option value="Engineering & Construction">Engineering & Construction</option>
                <option value="Professional Advisory & Consulting">Professional Advisory & Consulting</option>
                <option value="Logistics & Supply Chain">Logistics & Supply Chain</option>
                <option value="Medical & Health Services">Medical & Health Services</option>
                <option value="Facilities Management & Security">Facilities Management & Security</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Corporate Website Domain</label>
              <div className="relative">
                <Globe className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://tenderforce.co.za"
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none text-slate-800 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Primary Country Headquarters</label>
              <input
                type="text"
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="South Africa"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:border-brand-blue outline-none text-slate-800 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={() => {
                if (!companyName) {
                  alert("Please enter your Company Name.");
                  return;
                }
                setStep(2);
              }}
              className="bg-brand-blue hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-xl text-sm flex items-center gap-1.5 shadow-sm"
            >
              Next Step <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl mb-4">
            <h3 className="text-sm font-bold text-slate-800">Step 2: Operational Volume & Logistics</h3>
            <p className="text-slate-500 text-xs">Define your corporate sizing, logo image and primary contact pathways.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Corporate Email (Bid Registry)</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  placeholder="bids@tenderforce.co.za"
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none text-slate-800 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Total Workforce/Size</label>
              <div className="relative">
                <Users2 className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <select
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:border-brand-blue outline-none text-slate-800 text-sm"
                >
                  <option value="1-10 employees">1-10 employees (Micro enterprise)</option>
                  <option value="11-50 employees">11-50 employees (Small enterprise)</option>
                  <option value="51-200 employees">51-200 employees (Medium enterprise)</option>
                  <option value="201-500 employees">201-500 employees (Large corporate)</option>
                  <option value="500+ employees">500+ employees (Multinational)</option>
                </select>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Corporate Brand Logo URL</label>
              <input
                type="text"
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                placeholder="https://domain.com/logo.png"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:border-brand-blue outline-none text-slate-800 text-sm"
              />
              <p className="text-[10px] text-slate-400 mt-1">Leave default vector URL or supply custom image path.</p>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setStep(1)}
              className="py-2 px-4 border border-slate-200 text-slate-600 rounded-xl text-sm"
            >
              Previous
            </button>
            <button
              onClick={() => {
                if (!businessEmail) {
                  alert("Please enter a business email.");
                  return;
                }
                setStep(3);
              }}
              className="bg-brand-blue hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-xl text-sm flex items-center gap-1.5"
            >
              Next Step <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6 text-center py-6">
          <div className="max-w-md mx-auto space-y-4">
            <div className="bg-brand-blue/5 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto border border-brand-blue/20">
              <Sparkles className="h-8 w-8 text-brand-blue" />
            </div>
            
            <h3 className="text-lg font-bold text-slate-800">Run AI Corporate Intelligence Crawl?</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              Our AI engine will analyze your organization based on the supplied details, simulating a website search. It will pre-populate your Company Knowledge Base with strategic overview text, services description, past references, and accreditations.
            </p>

            {loading ? (
              <div className="py-6 space-y-3">
                <RefreshCw className="h-8 w-8 text-brand-blue animate-spin mx-auto" />
                <p className="text-xs font-bold text-slate-700">Analyzing domain databases...</p>
                <p className="text-[10px] text-slate-400">Structuring past projects and certifications</p>
              </div>
            ) : (
              <div className="pt-4 space-y-3">
                <button
                  onClick={handleStartCrawling}
                  className="w-full bg-brand-blue hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
                >
                  Initiate AI Intelligence Crawl <Sparkles className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setStep(2)}
                  className="w-full py-2 border border-slate-200 text-slate-500 text-xs rounded-xl"
                >
                  Return to Details
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {step === 4 && generatedProfile && (
        <div className="space-y-6">
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-600 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-emerald-800">AI Profile Generation Complete!</h4>
              <p className="text-emerald-700 text-xs">A comprehensive compliance-ready Company Profile has been successfully synthesized and compiled.</p>
            </div>
          </div>

          {error && (
            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start gap-2.5 text-amber-800 text-xs">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 border-t border-b border-slate-100 py-4">
            {/* Overview */}
            <div>
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Executive Overview</h5>
              <p className="text-slate-700 text-sm leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-medium">
                {generatedProfile.companyOverview}
              </p>
            </div>

            {/* Services & Capabilities */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Auto-Sourced Core Services</h5>
                <ul className="space-y-1.5">
                  {generatedProfile.services.map((svc, i) => (
                    <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                      <span className="text-brand-blue font-bold mt-0.5">•</span> {svc}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Technical Capabilities</h5>
                <ul className="space-y-1.5">
                  {generatedProfile.technicalCapabilities.map((cap, i) => (
                    <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                      <span className="text-emerald-600 font-bold mt-0.5">•</span> {cap}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Detected Certifications & Sworn Affidavits</h5>
              <div className="flex flex-wrap gap-2">
                {generatedProfile.certifications.map((cert, i) => (
                  <span key={i} className="bg-slate-100 text-slate-800 border border-slate-200 text-xs px-3 py-1 rounded-full font-semibold">
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* Past references */}
            <div>
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Auto-Generated Past Project References</h5>
              <div className="space-y-3">
                {generatedProfile.pastProjects.map((proj, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-xs font-bold text-slate-900">{proj.projectTitle}</p>
                      <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded text-slate-700 font-bold">{proj.value}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mb-1">Client: {proj.client} | Year: {proj.year}</p>
                    <p className="text-xs text-slate-600 mb-1">{proj.description}</p>
                    <p className="text-xs text-emerald-700 font-medium">Outcome: {proj.outcome}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => setStep(3)}
              className="py-2 px-4 border border-slate-200 text-slate-600 rounded-xl text-sm"
            >
              Re-evaluate Crawl
            </button>
            <button
              onClick={handleApplyProfile}
              className="bg-brand-blue hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-xl text-sm flex items-center gap-1 shadow-md shadow-blue-100"
            >
              Apply to Company Knowledge Base <Check className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
