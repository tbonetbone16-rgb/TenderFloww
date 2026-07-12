import React, { useState, useMemo, useEffect } from "react";
import { 
  Users, CheckCircle2, Clock, MessageSquare, Plus, Trash2, Edit3, 
  Sparkles, ShieldCheck, UserCheck, RefreshCw, Layers, ShieldAlert,
  ChevronRight, Calendar, Paperclip, Send, FileText, CheckCircle,
  XCircle, Filter, AlertCircle, RefreshCw as RotateCw, Star
} from "lucide-react";
import { TeamMember, BidTask, BidComment, Tender, UploadedDocument } from "../types";

// Dynamic Extended Team list to include Executive Role
const COLLABORATION_TEAM: TeamMember[] = [
  {
    id: "team-1",
    name: "Thabo Molefe",
    email: "thabomolefe95@gmail.com",
    role: "Bid Manager",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: "team-2",
    name: "Jane Smith",
    email: "jane.smith@tenderforce.co.za",
    role: "Administrator",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: "team-3",
    name: "Sarah Jenkins",
    email: "sarah.j@tenderforce.co.za",
    role: "Technical Writer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: "team-4",
    name: "David Nkosi",
    email: "d.nkosi@tenderforce.co.za",
    role: "Reviewer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: "team-5",
    name: "Elena Rostova",
    email: "e.rostova@tenderforce.co.za",
    role: "Finance",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: "team-6",
    name: "Sipho Nkosi",
    email: "s.nkosi@tenderforce.co.za",
    role: "Executive",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
];

// Document Status & Version representation
interface CollaborativeDocument {
  id: string;
  name: string;
  category: string;
  version: number;
  status: "Draft" | "Pending Review" | "Changes Requested" | "Approved" | "Executive Signed-off";
  lastUpdated: string;
  updatedBy: string;
  approver?: string;
  history: Array<{
    version: number;
    updatedBy: string;
    timestamp: string;
    changes: string;
  }>;
}

// Initial Collaborate Tasks
const INITIAL_TASKS: BidTask[] = [
  {
    id: "task-1",
    title: "Upload verified SARS Tax Status Certificate Pin",
    assignedTo: "team-2",
    dueDate: "2026-07-15",
    status: "Done",
    tenderId: "tend-101"
  },
  {
    id: "task-2",
    title: "Draft secure methodology cloud architecture summary",
    assignedTo: "team-3",
    dueDate: "2026-07-20",
    status: "In Progress",
    tenderId: "tend-101"
  },
  {
    id: "task-3",
    title: "Audit local pricing narrative margins for mSCOA guidelines",
    assignedTo: "team-5",
    dueDate: "2026-07-22",
    status: "Todo",
    tenderId: "tend-102"
  },
  {
    id: "task-4",
    title: "Sign off as Executive Sponsor for Durban Health records bid",
    assignedTo: "team-6",
    dueDate: "2026-07-24",
    status: "Todo",
    tenderId: "tend-101"
  }
];

// Initial Collaborative Comments
const INITIAL_COMMENTS: BidComment[] = [
  {
    id: "comm-1",
    text: "Reviewing the technical proposal. @Sarah Jenkins, did we confirm the redundancy clusters are mapped to localized South African nodes?",
    authorName: "David Nkosi",
    authorRole: "Reviewer",
    timestamp: "2026-07-11T09:12:00Z",
    section: "Technical Proposal"
  },
  {
    id: "comm-2",
    text: "Yes David! Fully Sovereignty-compliant. Redundant systems are mirrored in Durban Tier-3 centers. Uploading structural layout. @Thabo Molefe",
    authorName: "Sarah Jenkins",
    authorRole: "Technical Writer",
    timestamp: "2026-07-11T10:30:00Z",
    section: "Technical Proposal"
  },
  {
    id: "comm-3",
    text: "Excellent work Sarah. Financial modeling matches the 80/20 preference layout correctly. Final margin is calculated at 14.2%. @Sipho Nkosi for final review.",
    authorName: "Elena Rostova",
    authorRole: "Finance",
    timestamp: "2026-07-11T14:15:00Z",
    section: "Pricing Narrative"
  }
];

// Interactive Activity Timeline Entries
interface CollaborativeLog {
  id: string;
  user: string;
  role: string;
  action: string;
  timestamp: string;
  type: "task" | "approval" | "comment" | "version" | "role_change" | "system";
  badgeColor: string;
}

const INITIAL_COLLAB_LOGS: CollaborativeLog[] = [
  {
    id: "collab-log-1",
    user: "Thabo Molefe",
    role: "Bid Manager",
    action: "Assigned Task 'Draft secure methodology cloud architecture summary' to Sarah Jenkins",
    timestamp: "2026-07-12T02:15:00Z",
    type: "task",
    badgeColor: "bg-blue-500"
  },
  {
    id: "collab-log-2",
    user: "Elena Rostova",
    role: "Finance",
    action: "Bushed SARS PIN file status to Version 2.0 with validated signatures",
    timestamp: "2026-07-12T03:30:00Z",
    type: "version",
    badgeColor: "bg-purple-500"
  },
  {
    id: "collab-log-3",
    user: "Sarah Jenkins",
    role: "Technical Writer",
    action: "Left a feedback comment on Technical Proposal mentioning David Nkosi",
    timestamp: "2026-07-12T04:00:00Z",
    type: "comment",
    badgeColor: "bg-emerald-500"
  }
];

interface CollaborationCenterViewProps {
  tenders: Tender[];
  files: UploadedDocument[];
  onLogAudit: (action: string, detail: string) => void;
}

export default function CollaborationCenterView({
  tenders,
  files,
  onLogAudit
}: CollaborationCenterViewProps) {

  // Current Impersonated Member State
  const [currentUser, setCurrentUser] = useState<TeamMember>(COLLABORATION_TEAM[0]); // Thabo Molefe initially
  const [activeSubTab, setActiveSubTab] = useState<"tasks" | "approvals" | "comments" | "timeline">("tasks");

  // Dynamic States
  const [tasks, setTasks] = useState<BidTask[]>(INITIAL_TASKS);
  const [comments, setComments] = useState<BidComment[]>(INITIAL_COMMENTS);
  const [logs, setLogs] = useState<CollaborativeLog[]>(INITIAL_COLLAB_LOGS);
  
  // Custom Doc Approvals
  const [collaborativeDocs, setCollaborativeDocs] = useState<CollaborativeDocument[]>([
    {
      id: "collab-doc-1",
      name: "SARS_Tax_Compliance_Status_Pin_2026.pdf",
      category: "Tax Clearance",
      version: 2,
      status: "Approved",
      lastUpdated: "2026-07-12T03:30:00Z",
      updatedBy: "Elena Rostova",
      approver: "Jane Smith",
      history: [
        { version: 1, updatedBy: "Jane Smith", timestamp: "2026-07-02T10:00:00Z", changes: "Initial upload of scanned tax clearance document." },
        { version: 2, updatedBy: "Elena Rostova", timestamp: "2026-07-12T03:30:00Z", changes: "Bushed SARS compliance pin with verified status digital signature." }
      ]
    },
    {
      id: "collab-doc-2",
      name: "Methodology_Cloud_Architecture_Secured.pdf",
      category: "Technical Proposal",
      version: 1,
      status: "Pending Review",
      lastUpdated: "2026-07-12T01:15:00Z",
      updatedBy: "Sarah Jenkins",
      history: [
        { version: 1, updatedBy: "Sarah Jenkins", timestamp: "2026-07-12T01:15:00Z", changes: "Initial technical architecture schematic drafting." }
      ]
    },
    {
      id: "collab-doc-3",
      name: "BBBEE_Sworn_Affidavit_Level_1_Signed.pdf",
      category: "B-BBEE Documentation",
      version: 1,
      status: "Approved",
      lastUpdated: "2026-07-05T09:40:00Z",
      updatedBy: "Elena Rostova",
      approver: "David Nkosi",
      history: [
        { version: 1, updatedBy: "Elena Rostova", timestamp: "2026-07-05T09:40:00Z", changes: "Uploaded commissioner of oaths certified B-BBEE affidavit." }
      ]
    }
  ]);

  // Comment Writing Inputs
  const [selectedTenderId, setSelectedTenderId] = useState<string>(tenders[0]?.id || "tend-101");
  const [newCommentText, setNewCommentText] = useState<string>("");
  const [selectedSection, setSelectedSection] = useState<string>("Technical Proposal");
  const [mentionTeammateId, setMentionTeammateId] = useState<string>("");

  // Task Writing Inputs
  const [newTaskTitle, setNewTaskTitle] = useState<string>("");
  const [taskAssigneeId, setTaskAssigneeId] = useState<string>("team-3");
  const [taskDueDate, setTaskDueDate] = useState<string>("2026-07-20");
  const [taskTenderId, setTaskTenderId] = useState<string>("tend-101");

  // Filter tasks by tender
  const [taskTenderFilter, setTaskTenderFilter] = useState<string>("All");

  // Impersonating and logging
  const handleImpersonateUser = (userId: string) => {
    const selected = COLLABORATION_TEAM.find(u => u.id === userId);
    if (selected) {
      setCurrentUser(selected);
      onLogAudit("Impersonate Team Role", `Switched active operator view to ${selected.name} (${selected.role}).`);
      
      // Log the action to the Collaboration Center log
      const newLog: CollaborativeLog = {
        id: `log-${Date.now()}`,
        user: "System",
        role: "Governance Console",
        action: `Operator switched simulated workspace perspective to ${selected.name} (${selected.role})`,
        timestamp: new Date().toISOString(),
        type: "role_change",
        badgeColor: "bg-slate-700"
      };
      setLogs(prev => [newLog, ...prev]);
    }
  };

  // Assigning Tasks
  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const assignedMember = COLLABORATION_TEAM.find(m => m.id === taskAssigneeId);
    const associatedTender = tenders.find(t => t.id === taskTenderId);

    const newTask: BidTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle,
      assignedTo: taskAssigneeId,
      dueDate: taskDueDate,
      status: "Todo",
      tenderId: taskTenderId
    };

    setTasks(prev => [newTask, ...prev]);
    onLogAudit(
      "Create Collaboration Task",
      `Assigned task '${newTaskTitle}' to ${assignedMember?.name} due ${taskDueDate}.`
    );

    // Create a collaboration audit entry
    const newCollabLog: CollaborativeLog = {
      id: `collab-log-${Date.now()}`,
      user: currentUser.name,
      role: currentUser.role,
      action: `Assigned new task to ${assignedMember?.name || "unassigned"}: "${newTaskTitle}" (Target: ${associatedTender?.number || "General"})`,
      timestamp: new Date().toISOString(),
      type: "task",
      badgeColor: "bg-blue-600"
    };

    setLogs(prev => [newCollabLog, ...prev]);
    setNewTaskTitle("");
  };

  const handleDeleteTask = (taskId: string, title: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    onLogAudit("Delete Collaboration Task", `Removed task assignment: "${title}"`);

    const newCollabLog: CollaborativeLog = {
      id: `collab-log-${Date.now()}`,
      user: currentUser.name,
      role: currentUser.role,
      action: `Deleted assigned task: "${title}"`,
      timestamp: new Date().toISOString(),
      type: "task",
      badgeColor: "bg-red-500"
    };
    setLogs(prev => [newCollabLog, ...prev]);
  };

  const handleUpdateTaskStatus = (taskId: string, newStatus: "Todo" | "In Progress" | "Done") => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, status: newStatus };
      }
      return t;
    }));

    const task = tasks.find(t => t.id === taskId);
    onLogAudit("Update Task Status", `Changed task status for '${task?.title}' to ${newStatus}.`);

    const newCollabLog: CollaborativeLog = {
      id: `collab-log-${Date.now()}`,
      user: currentUser.name,
      role: currentUser.role,
      action: `Updated task status to [${newStatus}] for: "${task?.title}"`,
      timestamp: new Date().toISOString(),
      type: "task",
      badgeColor: "bg-sky-500"
    };
    setLogs(prev => [newCollabLog, ...prev]);
  };

  // Comment Creation
  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    let finalCommentText = newCommentText;
    if (mentionTeammateId) {
      const teammate = COLLABORATION_TEAM.find(m => m.id === mentionTeammateId);
      if (teammate) {
        finalCommentText = `@${teammate.name} ${finalCommentText}`;
      }
    }

    const newComment: BidComment = {
      id: `comm-${Date.now()}`,
      text: finalCommentText,
      authorName: currentUser.name,
      authorRole: currentUser.role,
      timestamp: new Date().toISOString(),
      section: selectedSection
    };

    setComments(prev => [newComment, ...prev]);
    onLogAudit("Post Collaboration Comment", `Left response in section '${selectedSection}'`);

    const newCollabLog: CollaborativeLog = {
      id: `collab-log-${Date.now()}`,
      user: currentUser.name,
      role: currentUser.role,
      action: `Commented in [${selectedSection}]: "${finalCommentText.slice(0, 80)}${finalCommentText.length > 80 ? "..." : ""}"`,
      timestamp: new Date().toISOString(),
      type: "comment",
      badgeColor: "bg-emerald-600"
    };
    setLogs(prev => [newCollabLog, ...prev]);
    
    // Clear inputs
    setNewCommentText("");
    setMentionTeammateId("");
  };

  // Document Approvals Workflow
  const handleReviewDocument = (docId: string, newStatus: "Approved" | "Changes Requested" | "Executive Signed-off") => {
    // Permission Clearance guards
    const hasReviewerClearance = currentUser.role === "Reviewer" || currentUser.role === "Administrator" || currentUser.role === "Bid Manager";
    const hasExecutiveClearance = currentUser.role === "Executive";

    if (newStatus === "Executive Signed-off" && !hasExecutiveClearance) {
      alert(`Access Denied: Impersonating role "${currentUser.role}". Executive Signature clearance is strictly required to provide final organizational sign-off.`);
      return;
    }

    if ((newStatus === "Approved" || newStatus === "Changes Requested") && !hasReviewerClearance) {
      alert(`Access Denied: Impersonating role "${currentUser.role}". Section reviewer, Administrator, or Bid Manager permissions are required.`);
      return;
    }

    setCollaborativeDocs(prev => prev.map(d => {
      if (d.id === docId) {
        return {
          ...d,
          status: newStatus,
          approver: currentUser.name,
          lastUpdated: new Date().toISOString()
        };
      }
      return d;
    }));

    const documentObj = collaborativeDocs.find(d => d.id === docId);
    onLogAudit("Document Clearance Review", `Approved document clearance state for '${documentObj?.name}' to [${newStatus}]`);

    const newCollabLog: CollaborativeLog = {
      id: `collab-log-${Date.now()}`,
      user: currentUser.name,
      role: currentUser.role,
      action: `Approved/Reviewed document "${documentObj?.name}" -> status updated to: [${newStatus}]`,
      timestamp: new Date().toISOString(),
      type: "approval",
      badgeColor: newStatus === "Approved" ? "bg-emerald-500" : newStatus === "Executive Signed-off" ? "bg-indigo-600" : "bg-rose-500"
    };
    setLogs(prev => [newCollabLog, ...prev]);
  };

  // Document Version Bump (Saves history entry)
  const handleVersionBump = (docId: string) => {
    const doc = collaborativeDocs.find(d => d.id === docId);
    if (!doc) return;

    const newVersionNum = doc.version + 1;
    const updateLog = prompt(`Provide historical version ${newVersionNum} log detail for "${doc.name}":`, `Revised technical compliance metrics.`);
    if (updateLog === null) return; // User cancelled

    setCollaborativeDocs(prev => prev.map(d => {
      if (d.id === docId) {
        return {
          ...d,
          version: newVersionNum,
          lastUpdated: new Date().toISOString(),
          updatedBy: currentUser.name,
          status: "Pending Review" as const, // resets to pending audit on change
          history: [
            {
              version: newVersionNum,
              updatedBy: currentUser.name,
              timestamp: new Date().toISOString(),
              changes: updateLog || "General compliance corrections and terminology update."
            },
            ...d.history
          ]
        };
      }
      return d;
    }));

    onLogAudit("Bump Document Version", `Bushed '${doc.name}' from v${doc.version} to v${newVersionNum}`);

    const newCollabLog: CollaborativeLog = {
      id: `collab-log-${Date.now()}`,
      user: currentUser.name,
      role: currentUser.role,
      action: `Bushed version for "${doc.name}" from v${doc.version} to v${newVersionNum} (SLA Pending Audit)`,
      timestamp: new Date().toISOString(),
      type: "version",
      badgeColor: "bg-purple-600"
    };
    setLogs(prev => [newCollabLog, ...prev]);
  };

  // Helper to parse mentions in text to highlight beautifully
  const renderCommentText = (text: string) => {
    const parts = text.split(/(@[A-Za-z]+\s[A-Za-z]+)/g);
    return parts.map((part, index) => {
      if (part.startsWith("@")) {
        const nameOnly = part.slice(1);
        const teammate = COLLABORATION_TEAM.find(m => m.name.toLowerCase() === nameOnly.toLowerCase());
        return (
          <span 
            key={index} 
            className="inline-flex items-center gap-0.5 bg-blue-50 text-blue-600 font-extrabold px-1.5 py-0.5 rounded border border-blue-200/60 text-[11px] align-baseline mx-0.5"
          >
            <Users className="h-3 w-3 shrink-0" />
            @{nameOnly}
            {teammate && <span className="text-[9px] font-medium text-slate-400">({teammate.role})</span>}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="space-y-6" id="collaboration-center-root">
      
      {/* C-Suite Banner & Active Operator Persona impersonation widget */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Users className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-wider">Enterprise Collaboration Center</h2>
              <p className="text-[11px] text-slate-400">
                Impersonate team roles, assign statutory tasks, draft comments with @mentions, and review compliance approvals.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Role Switcher */}
        <div className="bg-slate-50 border border-slate-200 p-2 rounded-xl flex items-center gap-2.5 w-full md:w-auto">
          <label htmlFor="team-impersonation-selector" className="text-[10px] font-black text-slate-400 uppercase tracking-wider pl-1.5">Simulation Role:</label>
          <select
            id="team-impersonation-selector"
            value={currentUser.id}
            onChange={(e) => handleImpersonateUser(e.target.value)}
            className="bg-white border border-slate-200 text-slate-800 font-extrabold text-xs px-2.5 py-1.5 rounded-lg focus:outline-hidden cursor-pointer"
          >
            {COLLABORATION_TEAM.map(member => (
              <option key={member.id} value={member.id}>
                {member.name} — {member.role}
              </option>
            ))}
          </select>
          <div className="hidden sm:flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
            <span className="text-[10px] font-extrabold text-emerald-600 uppercase">Live</span>
          </div>
        </div>
      </div>

      {/* Sub tabs selector */}
      <div className="flex border-b border-slate-200 gap-1.5">
        {[
          { id: "tasks", label: "Task Board & Assignments", icon: CheckCircle2 },
          { id: "approvals", label: "Document Approvals & Versioning", icon: Layers },
          { id: "comments", label: "Collaborative Mentions Hub", icon: MessageSquare },
          { id: "timeline", label: "Unified Activity Ledger", icon: Clock }
        ].map(subTab => {
          const Icon = subTab.icon;
          const isActive = activeSubTab === subTab.id;
          return (
            <button
              key={subTab.id}
              onClick={() => setActiveSubTab(subTab.id as any)}
              className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all cursor-pointer ${
                isActive 
                  ? "border-blue-600 text-blue-600 font-extrabold" 
                  : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
              {subTab.label}
            </button>
          );
        })}
      </div>

      {/* Active Panel View */}
      <div className="bg-transparent">
        
        {/* TAB 1: Task Board & Assignments */}
        {activeSubTab === "tasks" && (
          <div className="grid lg:grid-cols-12 gap-6" id="tasks-subtab-container">
            
            {/* Left Column: Create task assignment */}
            <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-2.5">
                <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1">
                  <Plus className="h-4 w-4 text-blue-500" /> Assign New Bid Task
                </h3>
                <p className="text-slate-400 text-[10px]">Delegate responsibilities with timelines linked directly to opportunity compliance.</p>
              </div>

              <form onSubmit={handleCreateTask} className="space-y-4">
                
                {/* Task Title */}
                <div className="space-y-1.5">
                  <label htmlFor="task-title-input" className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Task Description</label>
                  <input
                    id="task-title-input"
                    type="text"
                    required
                    placeholder="e.g. Gather ISO 27001 Security certification proof"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    className="w-full text-xs font-semibold px-3 py-2 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                {/* Team Assignment */}
                <div className="space-y-1.5">
                  <label htmlFor="task-assignee-select" className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Assign Stakeholder Officer</label>
                  <select
                    id="task-assignee-select"
                    value={taskAssigneeId}
                    onChange={(e) => setTaskAssigneeId(e.target.value)}
                    className="w-full text-xs font-bold px-2.5 py-2 border border-slate-200 rounded-xl focus:border-blue-500 bg-white cursor-pointer"
                  >
                    {COLLABORATION_TEAM.map(m => (
                      <option key={m.id} value={m.id}>{m.name} — {m.role}</option>
                    ))}
                  </select>
                </div>

                {/* Target Tender */}
                <div className="space-y-1.5">
                  <label htmlFor="task-tender-select" className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Linked Opportunity Tender</label>
                  <select
                    id="task-tender-select"
                    value={taskTenderId}
                    onChange={(e) => setTaskTenderId(e.target.value)}
                    className="w-full text-xs font-bold px-2.5 py-2 border border-slate-200 rounded-xl focus:border-blue-500 bg-white cursor-pointer"
                  >
                    {tenders.map(t => (
                      <option key={t.id} value={t.id}>{t.number} — {t.title.slice(0, 35)}...</option>
                    ))}
                  </select>
                </div>

                {/* Due Date */}
                <div className="space-y-1.5">
                  <label htmlFor="task-due-date" className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">SLA Compliance Due Date</label>
                  <input
                    id="task-due-date"
                    type="date"
                    required
                    value={taskDueDate}
                    onChange={(e) => setTaskDueDate(e.target.value)}
                    className="w-full text-xs font-semibold px-3 py-2 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-hidden bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-all"
                >
                  <Plus className="h-4 w-4" /> Assign Bid Task
                </button>

              </form>
            </div>

            {/* Right Column: List and Manage Tasks */}
            <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                <div>
                  <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="h-4.5 w-4.5 text-blue-500" /> Active Workflow Status Assignments
                  </h3>
                  <p className="text-slate-400 text-[10px]">Track compliance submittals progress. Filter by target opportunity.</p>
                </div>

                {/* Tender Filter Selector */}
                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg text-[11px] font-bold">
                  <Filter className="h-3 w-3 text-slate-400" />
                  <select
                    id="task-tender-filter-select"
                    value={taskTenderFilter}
                    onChange={(e) => setTaskTenderFilter(e.target.value)}
                    className="bg-transparent font-extrabold text-slate-700 focus:outline-hidden cursor-pointer text-[11px]"
                  >
                    <option value="All">All Opportunities</option>
                    {tenders.map(t => (
                      <option key={t.id} value={t.id}>{t.number}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Tasks List */}
              <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                {tasks
                  .filter(task => taskTenderFilter === "All" || task.tenderId === taskTenderFilter)
                  .map(task => {
                    const assignee = COLLABORATION_TEAM.find(m => m.id === task.assignedTo) || COLLABORATION_TEAM[0];
                    const associatedTender = tenders.find(t => t.id === task.tenderId);

                    return (
                      <div 
                        key={task.id} 
                        className="p-3.5 bg-white border border-slate-100 hover:border-slate-300 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[8.5px] font-extrabold uppercase tracking-widest bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                              {associatedTender?.number || "General RFP"}
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium">Due Date: {task.dueDate}</span>
                          </div>
                          <p className="text-xs font-extrabold text-slate-800 leading-snug">{task.title}</p>
                          
                          {/* Assignee Card */}
                          <div className="flex items-center gap-1.5 pt-1">
                            <img src={assignee.avatar} alt={assignee.name} className="w-4 h-4 rounded-full border" />
                            <span className="text-[10px] font-bold text-slate-500">
                              Assigned: {assignee.name} <span className="text-[9px] font-medium text-slate-400">({assignee.role})</span>
                            </span>
                          </div>
                        </div>

                        {/* Status Switches and action */}
                        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                          
                          {/* Task Status Selector dropdown */}
                          <select
                            id={`task-status-selector-${task.id}`}
                            value={task.status}
                            onChange={(e) => handleUpdateTaskStatus(task.id, e.target.value as any)}
                            className={`text-[10.5px] font-black px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                              task.status === "Done" 
                                ? "bg-emerald-50 border-emerald-200 text-emerald-700" 
                                : task.status === "In Progress"
                                ? "bg-blue-50 border-blue-200 text-blue-700"
                                : "bg-slate-50 border-slate-200 text-slate-700"
                            }`}
                          >
                            <option value="Todo">Todo</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Completed</option>
                          </select>

                          {/* Delete Task */}
                          <button
                            onClick={() => handleDeleteTask(task.id, task.title)}
                            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-slate-100 rounded-lg transition-all"
                            title="Remove Task"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>

                        </div>

                      </div>
                    );
                  })}

                {tasks.length === 0 && (
                  <div className="text-center py-12 text-slate-400 space-y-2">
                    <AlertCircle className="h-8 w-8 mx-auto text-slate-300" />
                    <p className="text-xs font-bold">No tasks assigned for current selection.</p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: Document Approvals & Versioning */}
        {activeSubTab === "approvals" && (
          <div className="space-y-6" id="approvals-subtab-container">
            
            {/* Overview stats info */}
            <div className="bg-slate-900 text-slate-100 p-4.5 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[8px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-black px-2 py-0.5 rounded uppercase">Compliance Portal Secure</span>
                <h4 className="text-xs font-black text-white">Dynamic Document Verification Pipeline</h4>
                <p className="text-[10.5px] text-slate-400">Reviewers must check SARS / CIPC documents and sign off before final digital submittal lock.</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2">
                  <RotateCw className="h-4 w-4 text-purple-400 shrink-0" />
                  <div>
                    <span className="block text-[9px] text-slate-400 uppercase">Impersonating Active Auditor</span>
                    <strong className="text-white text-[11px]">{currentUser.name} ({currentUser.role})</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Document approvals grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {collaborativeDocs.map(doc => {
                const badgeColor = 
                  doc.status === "Approved" 
                    ? "bg-emerald-100 text-emerald-800 border-emerald-200" 
                    : doc.status === "Executive Signed-off" 
                    ? "bg-indigo-100 text-indigo-800 border-indigo-200"
                    : doc.status === "Changes Requested"
                    ? "bg-rose-100 text-rose-800 border-rose-200"
                    : "bg-amber-100 text-amber-800 border-amber-200";

                return (
                  <div key={doc.id} className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4 transition-all">
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-1">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">{doc.category}</span>
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border ${badgeColor}`}>
                          {doc.status}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <span className="p-2 bg-slate-50 text-slate-600 rounded-xl shrink-0 self-start border border-slate-100">
                          <FileText className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-xs font-black text-slate-800 truncate leading-snug">{doc.name}</h4>
                          <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold pt-0.5">
                            <span>v{doc.version}.0</span>
                            <span>•</span>
                            <span className="truncate">By {doc.updatedBy}</span>
                          </div>
                        </div>
                      </div>

                      {/* Approval statement */}
                      {doc.approver && (
                        <div className="bg-emerald-500/5 border border-emerald-500/10 p-2 rounded-xl text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Cleared Sign-off: {doc.approver}</span>
                        </div>
                      )}
                    </div>

                    {/* Version History Breakdown block */}
                    <div className="space-y-1.5 border-t border-slate-100 pt-3">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Audit History Logs</span>
                      <div className="space-y-1.5 max-h-24 overflow-y-auto pr-1">
                        {doc.history.map((hist, index) => (
                          <div key={index} className="text-[10px] leading-relaxed bg-slate-50 p-2 rounded-lg border border-slate-100/60 font-semibold">
                            <div className="flex justify-between items-center text-slate-500 font-bold text-[9.5px]">
                              <span>v{hist.version}.0 by {hist.updatedBy}</span>
                              <span>{hist.timestamp.split("T")[0]}</span>
                            </div>
                            <p className="text-slate-700 font-medium mt-0.5">{hist.changes}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions block */}
                    <div className="pt-3.5 border-t border-slate-100 flex flex-col gap-2">
                      <div className="flex justify-between gap-2">
                        <button
                          onClick={() => handleReviewDocument(doc.id, "Approved")}
                          className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[10px] font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-all"
                        >
                          <CheckCircle className="h-3.5 w-3.5" /> Pass Audit
                        </button>
                        <button
                          onClick={() => handleReviewDocument(doc.id, "Changes Requested")}
                          className="flex-1 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-[10px] font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-all"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Revise
                        </button>
                      </div>

                      {/* Executive Sign-off button */}
                      <button
                        onClick={() => handleReviewDocument(doc.id, "Executive Signed-off")}
                        className="w-full py-1.5 bg-slate-900 hover:bg-slate-800 text-indigo-400 border border-slate-800 rounded-lg text-[10px] font-black flex items-center justify-center gap-1 cursor-pointer transition-all"
                      >
                        <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500 animate-pulse" /> Executive Sign-off
                      </button>

                      {/* Version Bump button */}
                      <button
                        onClick={() => handleVersionBump(doc.id)}
                        className="w-full py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-all"
                      >
                        <RotateCw className="h-3 w-3 text-slate-400" /> Bump Document Version (v{doc.version + 1}.0)
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        )}

        {/* TAB 3: Collaborative Mentions Hub */}
        {activeSubTab === "comments" && (
          <div className="grid lg:grid-cols-12 gap-6" id="comments-subtab-container">
            
            {/* Left Column: Post comment workshop */}
            <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-2.5">
                <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="h-4.5 w-4.5 text-blue-500" /> Dynamic Mentions Workshop
                </h3>
                <p className="text-slate-400 text-[10px]">Discuss bid criteria, tag team members instantly, and coordinate sections.</p>
              </div>

              <form onSubmit={handlePostComment} className="space-y-4">
                
                {/* Active Member Impersonation reminder */}
                <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-xl flex items-center gap-2">
                  <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full border border-blue-200" />
                  <div>
                    <span className="block text-[8px] font-black text-slate-400 uppercase">Commenting Active Persona</span>
                    <strong className="text-slate-800 text-xs">{currentUser.name}</strong>
                    <span className="text-[10px] text-slate-400 ml-1.5">({currentUser.role})</span>
                  </div>
                </div>

                {/* Tag/Mention Teammate Selector */}
                <div className="space-y-1.5">
                  <label htmlFor="comment-teammate-select" className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-blue-500" /> Tag Teammate Shortcut
                  </label>
                  <select
                    id="comment-teammate-select"
                    value={mentionTeammateId}
                    onChange={(e) => setMentionTeammateId(e.target.value)}
                    className="w-full text-xs font-bold px-2.5 py-2 border border-slate-200 rounded-xl bg-white focus:border-blue-500 cursor-pointer"
                  >
                    <option value="">-- Click to choose a team member to mention --</option>
                    {COLLABORATION_TEAM.filter(m => m.id !== currentUser.id).map(m => (
                      <option key={m.id} value={m.id}>
                        Mention @{m.name} ({m.role})
                      </option>
                    ))}
                  </select>
                  <p className="text-[9.5px] text-slate-400 leading-normal">
                    Choosing a teammate auto-injects their handle into your message, triggering an instant SLA alert notification.
                  </p>
                </div>

                {/* Linked Section */}
                <div className="space-y-1.5">
                  <label htmlFor="comment-section-select" className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Target Proposal Section</label>
                  <select
                    id="comment-section-select"
                    value={selectedSection}
                    onChange={(e) => setSelectedSection(e.target.value)}
                    className="w-full text-xs font-bold px-2.5 py-2 border border-slate-200 rounded-xl bg-white focus:border-blue-500 cursor-pointer"
                  >
                    <option value="Executive Summary">Executive Summary</option>
                    <option value="Technical Proposal">Technical Proposal</option>
                    <option value="Pricing Narrative">Pricing Narrative</option>
                    <option value="Risk Management">Risk Management</option>
                    <option value="Methodology">Methodology & SLA</option>
                  </select>
                </div>

                {/* Comment Text */}
                <div className="space-y-1.5">
                  <label htmlFor="comment-text-textarea" className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Feedback narrative</label>
                  <textarea
                    id="comment-text-textarea"
                    required
                    rows={4}
                    placeholder="Provide critique, ask for revision clearance, or request signed affidavits..."
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    className="w-full text-xs font-semibold px-3 py-2 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-all"
                >
                  <Send className="h-3.5 w-3.5" /> Dispatch Comment Mention
                </button>

              </form>
            </div>

            {/* Right Column: Live Comment Threads Feed */}
            <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-2.5">
                <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare className="h-4.5 w-4.5 text-blue-500 animate-pulse" /> Live Proposal feedback threads
                </h3>
                <p className="text-slate-400 text-[10px]">Review collaborative feedback and structural corrections from team members.</p>
              </div>

              {/* Feed List */}
              <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
                {comments.map((comm) => {
                  const author = COLLABORATION_TEAM.find(m => m.name === comm.authorName) || COLLABORATION_TEAM[0];
                  
                  return (
                    <div key={comm.id} className="p-3.5 bg-slate-50 border border-slate-100 hover:border-slate-200 rounded-xl flex gap-3 transition-all text-left">
                      <img src={author.avatar} alt={comm.authorName} className="w-8 h-8 rounded-full border shrink-0 mt-0.5" />
                      
                      <div className="space-y-1 flex-1">
                        <div className="flex justify-between items-baseline">
                          <div className="flex items-center gap-1.5">
                            <strong className="text-xs font-black text-slate-800">{comm.authorName}</strong>
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">({comm.authorRole})</span>
                          </div>
                          <span className="text-[9px] text-slate-400 font-mono">
                            {comm.timestamp.includes("T") ? comm.timestamp.split("T")[1].slice(0, 5) : "Just now"}
                          </span>
                        </div>

                        {/* Tagged section target */}
                        <div className="pt-0.5">
                          <span className="text-[9px] bg-blue-500/10 text-blue-600 font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                            Section: {comm.section}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 font-semibold leading-relaxed pt-1 whitespace-pre-wrap">
                          {renderCommentText(comm.text)}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {comments.length === 0 && (
                  <div className="text-center py-16 text-slate-400">
                    <MessageSquare className="h-10 w-10 mx-auto mb-2 text-slate-300 animate-pulse" />
                    <p className="text-xs font-bold">No feedback threads registered.</p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 4: Unified Activity Timeline */}
        {activeSubTab === "timeline" && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4" id="timeline-subtab-container">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="h-4.5 w-4.5 text-blue-500" /> Enterprise Team Governance Activity Ledger
                </h3>
                <p className="text-slate-400 text-[10px]">
                  Real-time tamper-proof chronological logs tracking roles, task assignments, document version bumps, and executive sign-offs.
                </p>
              </div>

              <button
                onClick={() => {
                  setLogs([
                    {
                      id: `collab-log-reset-${Date.now()}`,
                      user: "System",
                      role: "Audit Log",
                      action: "Operational ledger initialized and verified against regional SLA keys",
                      timestamp: new Date().toISOString(),
                      type: "system",
                      badgeColor: "bg-slate-900"
                    }
                  ]);
                  onLogAudit("Flush Collaboration Ledger", "User executed clearance command on collaboration center logs.");
                }}
                className="text-[10px] font-extrabold text-slate-400 hover:text-red-500 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-red-200 hover:bg-red-50 transition-all cursor-pointer"
              >
                Clear History Logs
              </button>
            </div>

            {/* Vertical timeline representation */}
            <div className="relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100 space-y-5 pl-8 max-h-[500px] overflow-y-auto pr-2">
              
              {logs.map((log) => {
                const dateObj = new Date(log.timestamp);
                const formatTime = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

                return (
                  <div key={log.id} className="relative group transition-all">
                    {/* Circle badge */}
                    <div className={`absolute -left-8.5 top-0.5 w-4 h-4 rounded-full border-2 border-white ring-4 ring-slate-50 ${log.badgeColor} shrink-0`} />

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-1 bg-slate-50/50 p-3.5 border border-slate-100 rounded-xl hover:border-slate-200 transition-all text-left">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <strong className="text-xs font-bold text-slate-800">{log.user}</strong>
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">({log.role})</span>
                          
                          {/* Type category tag */}
                          <span className="text-[8px] font-black uppercase tracking-wider bg-slate-100 text-slate-500 px-1.5 rounded-sm">
                            {log.type}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-slate-600 leading-normal">{log.action}</p>
                      </div>

                      <span className="text-[9.5px] text-slate-400 font-mono shrink-0 font-medium sm:text-right mt-1 sm:mt-0">
                        {log.timestamp.split("T")[0]} • {formatTime}
                      </span>
                    </div>

                  </div>
                );
              })}

              {logs.length === 0 && (
                <div className="text-center py-16 text-slate-400">
                  <Clock className="h-9 w-9 mx-auto mb-2 text-slate-300 animate-spin" style={{ animationDuration: '4s' }} />
                  <p className="text-xs font-bold">Active ledger is empty. Logs will appear dynamically as actions execute.</p>
                </div>
              )}

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
