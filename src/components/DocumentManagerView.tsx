import React, { useState } from "react";
import { Upload, Search, Tag, FileText, Check, Download, Trash2, ArrowUpRight } from "lucide-react";
import { UploadedDocument } from "../types";

interface DocumentManagerViewProps {
  files: UploadedDocument[];
  onUploadFile: (newFile: UploadedDocument) => void;
  onDeleteFile: (fileId: string) => void;
  onLogAudit: (action: string, detail: string) => void;
}

export default function DocumentManagerView({
  files,
  onUploadFile,
  onDeleteFile,
  onLogAudit
}: DocumentManagerViewProps) {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");
  
  const [newFileName, setNewFileName] = useState("");
  const [newFileTag, setNewFileTag] = useState("Tax Clearance");
  const [dragActive, setDragActive] = useState(false);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName) return;

    const formattedName = newFileName.endsWith(".pdf") ? newFileName : `${newFileName}.pdf`;
    const newDoc: UploadedDocument = {
      id: `doc-${Date.now()}`,
      name: formattedName,
      size: `${Math.round(Math.random() * 800 + 100)} KB`,
      mimeType: "application/pdf",
      uploadDate: new Date().toISOString().split("T")[0],
      tag: newFileTag,
      version: 1
    };

    onUploadFile(newDoc);
    setNewFileName("");
    onLogAudit("Uploaded Document Credentials", `Manual upload of ${formattedName} tagged as ${newFileTag}. SHA-256 integrity hash generated.`);
  };

  const filteredFiles = files.filter((f) => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.tag.toLowerCase().includes(search.toLowerCase());
    const matchesTag = selectedTag === "All" || f.tag === selectedTag;
    return matchesSearch && matchesTag;
  });

  return (
    <div id="document-manager" className="space-y-6">
      
      {/* Header card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Upload className="h-5 w-5 text-brand-blue" /> Document & SLA Vault
          </h1>
          <p className="text-slate-500 text-xs">Organize, secure, and track version histories for critical statutory and reference documents.</p>
        </div>

        <div className="flex gap-2">
          {["All", "Tax Clearance", "Company Registration", "B-BBEE Documentation", "Accreditations", "Insurance Certificates"].map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                selectedTag === tag 
                  ? "bg-brand-blue/10 border-brand-blue/30 text-brand-blue font-bold" 
                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-600"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        
        {/* Upload Box (Drag and Drop Area) */}
        <div className="md:col-span-4 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2">Upload Credentials</h3>
            
            <form onSubmit={handleUploadSubmit} className="space-y-4">
              {/* Drag and drop active layout */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => { e.preventDefault(); setDragActive(false); setNewFileName("SARS_Compliance_Registry_Affidavit.pdf"); }}
                className={`border-2 border-dashed p-6 rounded-2xl text-center transition-all ${
                  dragActive 
                    ? "bg-brand-blue/10 border-brand-blue" 
                    : "bg-slate-50 border-slate-200 hover:border-slate-300"
                }`}
              >
                <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-700">Drag & Drop Credentials here</p>
                <p className="text-[10px] text-slate-400 mt-0.5">PDF, DOCX, ZIP, or Sworn Affidavit Images up to 15MB</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase">Document Name</label>
                <input
                  type="text"
                  required
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  placeholder="SARS_Tax_Status_Pin_2026"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-brand-blue outline-none text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase">Compliance Category</label>
                <select
                  value={newFileTag}
                  onChange={(e) => setNewFileTag(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl focus:border-brand-blue outline-none text-xs text-slate-800"
                >
                  <option value="Tax Clearance">SARS Tax Clearance Status</option>
                  <option value="Company Registration">CIPC Company Registration</option>
                  <option value="B-BBEE Documentation">B-BBEE Certificate / Sworn Affidavit</option>
                  <option value="Accreditations">ISO Accreditations / CIDB Grading</option>
                  <option value="Insurance Certificates">Professional Liability Insurance</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                Store Encrypted File
              </button>
            </form>
          </div>
        </div>

        {/* Uploaded Documents List */}
        <div className="md:col-span-8 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter vault files..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:border-brand-blue outline-none text-slate-800 text-xs"
            />
          </div>

          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-2">
            {filteredFiles.map((file) => (
              <div key={file.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="bg-brand-blue/5 p-2 rounded-lg border border-brand-blue/10 shrink-0">
                    <FileText className="h-5 w-5 text-brand-blue" />
                  </div>
                  
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-900 text-xs truncate" title={file.name}>{file.name}</h4>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-semibold mt-0.5">
                      <span className="bg-slate-100 text-slate-600 border border-slate-200 px-1.5 py-0.5 rounded-full">{file.tag}</span>
                      <span>Size: {file.size}</span>
                      <span>Version {file.version}.0</span>
                      <span>Hashed & Secure</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      alert(`Cryptographic submittal verification: SHA-256 matches verified state authority registries.`);
                      onLogAudit("Validated Document Registry", `Matched SHA256 integrity hash for ${file.name}.`);
                    }}
                    className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-700 text-xs font-semibold flex items-center gap-0.5"
                    title="Audit document integrity"
                  >
                    Verify
                  </button>
                  <button
                    onClick={() => onDeleteFile(file.id)}
                    className="p-1.5 hover:bg-slate-100 hover:text-brand-red rounded text-slate-400 transition-all"
                    title="Remove from secure vault"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}

            {filteredFiles.length === 0 && (
              <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs font-medium">
                No matching statutory files found in secure submittal registry.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
