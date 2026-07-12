import { useState } from "react";
import { Search, Edit, Check, Briefcase, Award, Shield, FileText, Plus, Users, Trash2, HelpCircle } from "lucide-react";
import { CompanyProfile, PastProject, KeyStaff } from "../types";

interface KnowledgeBaseViewProps {
  profile: CompanyProfile;
  onUpdateProfile: (updated: CompanyProfile) => void;
  onLogAudit: (action: string, detail: string) => void;
}

export default function KnowledgeBaseView({ profile, onUpdateProfile, onLogAudit }: KnowledgeBaseViewProps) {
  const [search, setSearch] = useState("");
  const [isEditingOverview, setIsEditingOverview] = useState(false);
  const [overviewText, setOverviewText] = useState(profile.companyOverview);

  const [editingProjectIdx, setEditingProjectIdx] = useState<number | null>(null);
  const [projectClient, setProjectClient] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [projectValue, setProjectValue] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [projectOutcome, setProjectOutcome] = useState("");

  const handleSaveOverview = () => {
    onUpdateProfile({ ...profile, companyOverview: overviewText });
    setIsEditingOverview(false);
    onLogAudit("Updated Company Overview", "Altered main business summary within secure knowledge base.");
  };

  const handleStartEditProject = (idx: number, proj: PastProject) => {
    setEditingProjectIdx(idx);
    setProjectClient(proj.client);
    setProjectTitle(proj.projectTitle);
    setProjectValue(proj.value);
    setProjectDescription(proj.description);
    setProjectOutcome(proj.outcome);
  };

  const handleSaveProject = (idx: number) => {
    const updatedProjects = [...profile.pastProjects];
    updatedProjects[idx] = {
      client: projectClient,
      projectTitle: projectTitle,
      year: updatedProjects[idx].year || "2024",
      value: projectValue,
      description: projectDescription,
      outcome: projectOutcome
    };
    onUpdateProfile({ ...profile, pastProjects: updatedProjects });
    setEditingProjectIdx(null);
    onLogAudit("Edited Project Reference", `Modified reference credentials for client ${projectClient}.`);
  };

  const handleAddNewProject = () => {
    const newProj: PastProject = {
      client: "New Enterprise Client",
      projectTitle: "Modern Cloud Migration",
      year: "2025",
      value: "R4,500,000",
      description: "Successfully spearheaded high-performance systems engineering operations.",
      outcome: "Delivered 100% on-time, fully compliant."
    };
    onUpdateProfile({ ...profile, pastProjects: [newProj, ...profile.pastProjects] });
    onLogAudit("Added Project Reference", "Created new past project credential record.");
  };

  const handleAddNewService = () => {
    const svc = prompt("Enter new core service offering:");
    if (svc) {
      onUpdateProfile({ ...profile, services: [...profile.services, svc] });
      onLogAudit("Added Core Service", `Inserted new service capability: ${svc}.`);
    }
  };

  const handleAddNewCapability = () => {
    const cap = prompt("Enter new technical capability/infrastructure tool:");
    if (cap) {
      onUpdateProfile({ ...profile, technicalCapabilities: [...profile.technicalCapabilities, cap] });
      onLogAudit("Added Technical Capability", `Inserted capability: ${cap}.`);
    }
  };

  const handleAddNewCertification = () => {
    const cert = prompt("Enter new corporate certification or accreditation:");
    if (cert) {
      onUpdateProfile({ ...profile, certifications: [...profile.certifications, cert] });
      onLogAudit("Added Accreditation", `Inserted credentials: ${cert}.`);
    }
  };

  // Filter items based on search query
  const matchesSearch = (text: string) => text.toLowerCase().includes(search.toLowerCase());

  const filteredProjects = profile.pastProjects.filter(p => 
    matchesSearch(p.client) || matchesSearch(p.projectTitle) || matchesSearch(p.description)
  );

  return (
    <div id="knowledge-base" className="space-y-6">
      
      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Shield className="h-5 w-5 text-brand-blue" /> Company Knowledge Base
          </h1>
          <p className="text-slate-500 text-xs">Manage secure repository records used to write compliant tender bids automatically.</p>
        </div>
        
        {/* Search bar */}
        <div className="relative max-w-sm w-full md:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search credentials..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-brand-blue outline-none text-slate-800 text-sm transition-all"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Left Column: Company Details Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <img src={profile.logoUrl} alt={profile.name} className="w-12 h-12 rounded-xl object-cover border border-slate-100" />
              <div>
                <h3 className="font-bold text-slate-900 leading-tight">{profile.name}</h3>
                <p className="text-slate-500 text-xs">{profile.industry}</p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-medium">Domain</span>
                <span className="text-slate-700 font-semibold">{profile.website || "N/A"}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-medium">Email</span>
                <span className="text-slate-700 font-semibold">{profile.businessEmail}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-medium">Workforce</span>
                <span className="text-slate-700 font-semibold">{profile.companySize}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-medium">Country</span>
                <span className="text-slate-700 font-semibold">{profile.country}</span>
              </div>
            </div>
          </div>

          {/* Accreditations & Certifications list */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Award className="h-4 w-4 text-emerald-500" /> Accreditations
              </h4>
              <button onClick={handleAddNewCertification} className="text-xs text-brand-blue font-bold flex items-center gap-0.5 hover:underline">
                <Plus className="h-3 w-3" /> Add
              </button>
            </div>
            
            <div className="space-y-2">
              {profile.certifications.map((cert, i) => (
                <div key={i} className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl text-xs font-bold text-slate-800 flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Overview & Project list */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Executive Overview card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-brand-blue" /> Executive Overview Narrative
              </h4>
              {isEditingOverview ? (
                <button onClick={handleSaveOverview} className="text-xs text-emerald-600 font-bold flex items-center gap-0.5 hover:underline">
                  <Check className="h-3.5 w-3.5" /> Save Section
                </button>
              ) : (
                <button onClick={() => setIsEditingOverview(true)} className="text-xs text-brand-blue font-bold flex items-center gap-0.5 hover:underline">
                  <Edit className="h-3 w-3" /> Edit Overview
                </button>
              )}
            </div>

            {isEditingOverview ? (
              <textarea
                value={overviewText}
                onChange={(e) => setOverviewText(e.target.value)}
                rows={4}
                className="w-full p-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:border-brand-blue outline-none"
              />
            ) : (
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                {profile.companyOverview}
              </p>
            )}
          </div>

          {/* Dynamic tabs of Services / Capabilities */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Briefcase className="h-4 w-4 text-slate-500" /> Core Services
                </h4>
                <button onClick={handleAddNewService} className="text-xs text-brand-blue font-bold flex items-center gap-0.5 hover:underline">
                  <Plus className="h-3 w-3" /> Add
                </button>
              </div>
              <ul className="space-y-2">
                {profile.services.map((svc, i) => (
                  <li key={i} className="text-xs text-slate-700 font-medium flex items-start gap-2">
                    <span className="text-brand-blue font-bold">•</span>
                    <span>{svc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Shield className="h-4 w-4 text-slate-500" /> Technical Capabilities
                </h4>
                <button onClick={handleAddNewCapability} className="text-xs text-brand-blue font-bold flex items-center gap-0.5 hover:underline">
                  <Plus className="h-3 w-3" /> Add
                </button>
              </div>
              <ul className="space-y-2">
                {profile.technicalCapabilities.map((cap, i) => (
                  <li key={i} className="text-xs text-slate-700 font-medium flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Past Projects List */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Briefcase className="h-4 w-4 text-brand-blue" /> Past Reference Letters & Wins ({filteredProjects.length})
              </h4>
              <button
                onClick={handleAddNewProject}
                className="bg-brand-blue hover:bg-blue-600 text-white text-xs font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 shadow-sm"
              >
                <Plus className="h-3 w-3" /> Add Record
              </button>
            </div>

            <div className="space-y-3">
              {filteredProjects.map((proj, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  {editingProjectIdx === idx ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={projectClient}
                          onChange={(e) => setProjectClient(e.target.value)}
                          placeholder="Client"
                          className="p-2 border border-slate-200 rounded-lg text-xs"
                        />
                        <input
                          type="text"
                          value={projectTitle}
                          onChange={(e) => setProjectTitle(e.target.value)}
                          placeholder="Project Title"
                          className="p-2 border border-slate-200 rounded-lg text-xs col-span-2"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={projectValue}
                          onChange={(e) => setProjectValue(e.target.value)}
                          placeholder="Budget Value"
                          className="p-2 border border-slate-200 rounded-lg text-xs"
                        />
                        <input
                          type="text"
                          value={projectOutcome}
                          onChange={(e) => setProjectOutcome(e.target.value)}
                          placeholder="Project Outcome"
                          className="p-2 border border-slate-200 rounded-lg text-xs"
                        />
                      </div>
                      <textarea
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        placeholder="Description"
                        rows={3}
                        className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingProjectIdx(null)}
                          className="px-3 py-1 border border-slate-200 text-slate-500 text-xs rounded-lg"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveProject(idx)}
                          className="px-3 py-1 bg-emerald-600 text-white text-xs rounded-lg"
                        >
                          Save Record
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Client: {proj.client}</p>
                          <h5 className="font-bold text-slate-900 text-sm leading-tight mt-0.5">{proj.projectTitle}</h5>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-full border border-slate-200">
                            {proj.value}
                          </span>
                          <button
                            onClick={() => handleStartEditProject(idx, proj)}
                            className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-700 transition-all"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-slate-600 text-xs leading-relaxed mb-2">
                        {proj.description}
                      </p>

                      <div className="flex items-center justify-between border-t border-slate-50 pt-2 text-[11px]">
                        <span className="text-slate-400 font-medium">Submittal Year: {proj.year}</span>
                        <span className="text-emerald-700 font-bold bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full">
                          Outcome: {proj.outcome}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
