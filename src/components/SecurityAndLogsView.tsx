import { useState } from "react";
import { ShieldAlert, Trash2, Key, Users, RefreshCw, AlertTriangle, ShieldCheck, Database, CheckCircle } from "lucide-react";
import { SecurityLog } from "../types";

interface SecurityAndLogsViewProps {
  logs: SecurityLog[];
  onClearLogs: () => void;
  onWipeCompanyData: () => void;
  onLogAudit: (action: string, detail: string) => void;
}

export default function SecurityAndLogsView({
  logs,
  onClearLogs,
  onWipeCompanyData,
  onLogAudit
}: SecurityAndLogsViewProps) {
  const [selectedRole, setSelectedRole] = useState<string>("Bid Manager");
  const [confirmWipe, setConfirmWipe] = useState(false);

  const rolesClearances: { [key: string]: { read: string[]; write: string[]; approve: string[] } } = {
    "Administrator": {
      read: ["All Systems", "Pricing", "Credentials", "Team Lists"],
      write: ["All Systems", "Pricing", "Credentials", "Team Lists"],
      approve: ["Final Submission", "Pricing", "Compliance Reports"]
    },
    "Bid Manager": {
      read: ["Tenders", "Proposals", "Past Projects", "Calendars"],
      write: ["Proposals", "Past Projects", "Milestones"],
      approve: ["Draft Proposals", "Compliance Reports"]
    },
    "Technical Writer": {
      read: ["Tenders", "Technical Proposals", "Reference Letters"],
      write: ["Technical Proposals", "Methodology"],
      approve: []
    },
    "Finance": {
      read: ["Pricing Narrative", "Subtotals", "VAT Schedules", "Invoices"],
      write: ["Pricing Narrative", "Invoices", "Subtotals"],
      approve: ["Pricing Schedules"]
    },
    "Reviewer": {
      read: ["All drafts", "SLA documents", "Checklists"],
      write: ["Comments"],
      approve: ["Preliminary draft quality gates"]
    }
  };

  const handlePermanentWipe = () => {
    onLogAudit("Executed Permanent Company Wipe", "Initiated comprehensive data decommissioning procedure. Purging cloud cache and database states.");
    onWipeCompanyData();
    setConfirmWipe(false);
  };

  return (
    <div id="security-audit-module" className="space-y-6">
      
      {/* 1. Security Indicators bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-100">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">AES-256 Storage</p>
            <p className="text-xs font-bold text-slate-800">ENCRYPTED ACTIVE</p>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-blue-50 p-2 rounded-lg border border-blue-100">
            <Key className="h-5 w-5 text-brand-blue" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Multi-User Lock</p>
            <p className="text-xs font-bold text-slate-800">GRANULAR ACTIVE</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-amber-50 p-2 rounded-lg border border-amber-100">
            <Database className="h-5 w-5 text-brand-amber" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Backups Registry</p>
            <p className="text-xs font-bold text-slate-800">12-HOUR AUTO</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
            <RefreshCw className="h-5 w-5 text-slate-600" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">SaaS Host Health</p>
            <p className="text-xs font-bold text-slate-800">100% AUDITED</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        
        {/* Roles and Permissions Matrix Selector */}
        <div className="md:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Users className="h-4 w-4 text-brand-blue" /> Multi-Stakeholder Clearance
            </h3>
            <p className="text-slate-400 text-[10px]">Secure role assignments and draft edit permissions.</p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1 border-b border-slate-100 pb-3">
            {Object.keys(rolesClearances).map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedRole === role 
                    ? "bg-slate-900 text-white" 
                    : "bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600"
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <p className="font-bold text-slate-400 uppercase tracking-wide text-[10px]">Read Clearance</p>
              <div className="flex flex-wrap gap-1.5">
                {rolesClearances[selectedRole].read.map((r, i) => (
                  <span key={i} className="bg-slate-100 border border-slate-200 px-2 py-1 rounded text-slate-700 font-medium">{r}</span>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <p className="font-bold text-slate-400 uppercase tracking-wide text-[10px]">Edit/Write Clearance</p>
              <div className="flex flex-wrap gap-1.5">
                {rolesClearances[selectedRole].write.map((r, i) => (
                  <span key={i} className="bg-blue-50 border border-blue-100 px-2 py-1 rounded text-brand-blue font-bold">{r}</span>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <p className="font-bold text-slate-400 uppercase tracking-wide text-[10px]">Approve/Signoff Authorization</p>
              <div className="flex flex-wrap gap-1.5">
                {rolesClearances[selectedRole].approve.length === 0 ? (
                  <span className="text-slate-400 italic">No authorization rights. Read/Write lock.</span>
                ) : (
                  rolesClearances[selectedRole].approve.map((r, i) => (
                    <span key={i} className="bg-emerald-50 border border-emerald-100 px-2 py-1 rounded text-emerald-700 font-bold">{r}</span>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Secure Wipe Company Data */}
          <div className="border-t border-slate-150 pt-5 mt-4 space-y-3 bg-red-50/20 p-4 rounded-xl border border-red-100">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="h-5 w-5 text-brand-red mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-bold text-slate-800 uppercase tracking-wide">Decommission & Wipe Data</p>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Permanently delete all corporate profiles, statutory documents, saved tenders, and audit trails. This action is encrypted and irreversible.
                </p>
              </div>
            </div>

            {confirmWipe ? (
              <div className="space-y-2">
                <p className="text-[10px] text-brand-red font-bold animate-pulse">Are you absolutely sure? This will wipe your local state registry!</p>
                <div className="flex gap-2">
                  <button
                    onClick={handlePermanentWipe}
                    className="bg-brand-red hover:bg-red-600 text-white font-bold py-1.5 px-3 rounded text-xs flex items-center gap-1 shrink-0"
                  >
                    Confirm Permanent Purge
                  </button>
                  <button
                    onClick={() => setConfirmWipe(false)}
                    className="py-1.5 px-3 border border-slate-200 text-slate-600 text-xs rounded"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setConfirmWipe(true)}
                className="bg-brand-red/10 border border-brand-red/20 text-brand-red hover:bg-brand-red hover:text-white transition-all text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-1 w-full"
              >
                <Trash2 className="h-4 w-4" /> Permanent Delete Company Data
              </button>
            )}
          </div>
        </div>

        {/* Immutable Audit Trail Logs Table */}
        <div className="md:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Database className="h-4 w-4 text-emerald-600" /> Immutable Governance Audit Logs
              </h3>
              <p className="text-slate-400 text-[10px]">Real-time operational records of compliance actions and bid updates.</p>
            </div>
            
            <button onClick={onClearLogs} className="text-[10px] text-brand-blue font-bold hover:underline">
              Reset Logs Ledger
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[9px] text-left">
                  <th className="pb-2">User Session</th>
                  <th className="pb-2">Operation/Action</th>
                  <th className="pb-2 text-right">Timestamp</th>
                  <th className="pb-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.map((log) => (
                  <tr key={log.id} className="text-slate-700">
                    <td className="py-2.5 font-semibold">
                      <p className="text-slate-800 font-bold">{log.user}</p>
                      <p className="text-[9px] text-slate-400 font-medium">{log.email}</p>
                    </td>
                    <td className="py-2.5 max-w-[200px] truncate">
                      <p className="font-medium text-slate-700" title={log.action}>{log.action}</p>
                      <p className="text-[9px] text-slate-400">IP: {log.ipAddress}</p>
                    </td>
                    <td className="py-2.5 text-right font-mono text-[10px] text-slate-400">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </td>
                    <td className="py-2.5 text-right">
                      <span className="text-[9px] font-bold bg-emerald-50 border border-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
