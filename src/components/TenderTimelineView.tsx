import React, { useState, useEffect } from "react";
import { 
  Clock, Calendar, User, CheckCircle2, AlertTriangle, AlertCircle, 
  ArrowUp, ArrowDown, Trash2, Edit3, Plus, RefreshCw, Sparkles, 
  HelpCircle, ShieldCheck, Check, Play, GripVertical, CheckSquare, ListTodo
} from "lucide-react";
import { Tender, TimelineMilestone } from "../types";

interface TenderTimelineViewProps {
  selectedTender: Tender | null;
  tenders: Tender[];
  onTenderSelect: (tender: Tender) => void;
  onLogAudit: (action: string, detail: string) => void;
}

const DEFAULT_TEAM_MEMBERS = [
  { name: "Thabo Molefe", role: "Bid Manager" },
  { name: "Sarah Naidoo", role: "Reviewer" },
  { name: "Ebrahim Patel", role: "Finance Director" },
  { name: "Sipho Nkosi", role: "Technical Lead" },
  { name: "System AI Agent", role: "Platform Automation" }
];

export default function TenderTimelineView({ 
  selectedTender, 
  tenders, 
  onTenderSelect, 
  onLogAudit 
}: TenderTimelineViewProps) {
  
  // Use today's date from additional metadata: 2026-07-12
  const TODAY_STR = "2026-07-12";

  // Helper to generate dates relative to 2026-07-12
  const getDateOffset = (days: number): string => {
    const baseDate = new Date(TODAY_STR);
    baseDate.setDate(baseDate.getDate() + days);
    return baseDate.toISOString().split("T")[0];
  };

  // Generate the default milestones list
  const generateDefaultMilestones = (tenderId: string | null): TimelineMilestone[] => {
    return [
      {
        id: `m-1-${tenderId || "general"}`,
        title: "Review Tender Requirements",
        owner: "Sarah Naidoo",
        dueDate: getDateOffset(0), // Today
        priority: "High",
        status: "Completed",
        estimatedDuration: "4 Hours",
        order: 1
      },
      {
        id: `m-2-${tenderId || "general"}`,
        title: "Draft Technical Proposal Outline",
        owner: "Sipho Nkosi",
        dueDate: getDateOffset(1), // Tomorrow
        priority: "High",
        status: "In Progress",
        estimatedDuration: "1.5 Days",
        order: 2
      },
      {
        id: `m-3-${tenderId || "general"}`,
        title: "Financial Modelling & Pricing Review",
        owner: "Ebrahim Patel",
        dueDate: getDateOffset(3),
        priority: "High",
        status: "Pending",
        estimatedDuration: "1 Day",
        order: 3
      },
      {
        id: `m-4-${tenderId || "general"}`,
        title: "Executive Management Approval",
        owner: "Thabo Molefe",
        dueDate: getDateOffset(4),
        priority: "Medium",
        status: "Pending",
        estimatedDuration: "6 Hours",
        order: 4
      },
      {
        id: `m-5-${tenderId || "general"}`,
        title: "Final Statutory Compliance Check",
        owner: "System AI Agent",
        dueDate: getDateOffset(5),
        priority: "High",
        status: "Pending",
        estimatedDuration: "2 Hours",
        order: 5
      },
      {
        id: `m-6-${tenderId || "general"}`,
        title: "RFP Portal Submission Assembly",
        owner: "Thabo Molefe",
        dueDate: getDateOffset(6),
        priority: "High",
        status: "Pending",
        estimatedDuration: "1 Day",
        order: 6
      },
      {
        id: `m-7-${tenderId || "general"}`,
        title: "Tender SLA Portal Receipt Confirmation",
        owner: "Sarah Naidoo",
        dueDate: getDateOffset(7),
        priority: "Medium",
        status: "Pending",
        estimatedDuration: "1 Hour",
        order: 7
      }
    ];
  };

  // State
  const [milestones, setMilestones] = useState<TimelineMilestone[]>([]);
  const [selectedTenderId, setSelectedTenderId] = useState<string>("");
  const [isAutoOverdue, setIsAutoOverdue] = useState<boolean>(true);
  
  // Drag and Drop States
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [dragOverItemId, setDragOverItemId] = useState<string | null>(null);

  // Edit / Add Modal States
  const [showModal, setShowModal] = useState<boolean>(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState<string>("");
  const [formOwner, setFormOwner] = useState<string>("Thabo Molefe");
  const [formDueDate, setFormDueDate] = useState<string>(TODAY_STR);
  const [formPriority, setFormPriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [formStatus, setFormStatus] = useState<"Completed" | "In Progress" | "Pending" | "Overdue">("Pending");
  const [formDuration, setFormDuration] = useState<string>("1 Day");

  // Load milestones when tender changes or on mount
  useEffect(() => {
    const activeTId = selectedTender ? selectedTender.id : (tenders[0]?.id || "general");
    setSelectedTenderId(activeTId);
    
    // Attempt to load from localStorage first for persistence
    const saved = localStorage.getItem(`tender_timeline_${activeTId}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as TimelineMilestone[];
        // Sort by order
        const sorted = parsed.sort((a, b) => a.order - b.order);
        setMilestones(checkAndApplyOverdue(sorted, isAutoOverdue));
      } catch (e) {
        const defaults = generateDefaultMilestones(activeTId);
        setMilestones(checkAndApplyOverdue(defaults, isAutoOverdue));
      }
    } else {
      const defaults = generateDefaultMilestones(activeTId);
      setMilestones(checkAndApplyOverdue(defaults, isAutoOverdue));
    }
  }, [selectedTender, tenders]);

  // Handle local state and localStorage persistence helper
  const saveMilestonesState = (newMilestones: TimelineMilestone[]) => {
    const sorted = [...newMilestones].sort((a, b) => a.order - b.order);
    setMilestones(sorted);
    const activeTId = selectedTender ? selectedTender.id : (tenders[0]?.id || "general");
    localStorage.setItem(`tender_timeline_${activeTId}`, JSON.stringify(sorted));
  };

  // Automatically update overdue items if due date is in the past and not completed
  const checkAndApplyOverdue = (items: TimelineMilestone[], active: boolean): TimelineMilestone[] => {
    if (!active) return items;
    let autoUpdatedCount = 0;
    
    const updated = items.map(m => {
      // If due date is strictly before TODAY_STR and status is not Completed, flag it as Overdue
      if (m.dueDate < TODAY_STR && m.status !== "Completed" && m.status !== "Overdue") {
        autoUpdatedCount++;
        return { ...m, status: "Overdue" as const };
      }
      return m;
    });

    if (autoUpdatedCount > 0) {
      // Log audit only if change was introduced
      setTimeout(() => {
        onLogAudit(
          "AI Timeline Overdue Alignment", 
          `Automatically updated ${autoUpdatedCount} task milestone(s) to OVERDUE based on date anchor ${TODAY_STR}.`
        );
      }, 500);
    }
    return updated;
  };

  // Trigger manual overdue alignment or toggle state
  const handleToggleAutoOverdue = () => {
    const newVal = !isAutoOverdue;
    setIsAutoOverdue(newVal);
    if (newVal) {
      const verified = checkAndApplyOverdue(milestones, true);
      saveMilestonesState(verified);
      onLogAudit("Enabled Auto-Overdue Engine", "Activated real-time statutory due-date threshold checking.");
    } else {
      onLogAudit("Disabled Auto-Overdue Engine", "Deactivated automatic date overdue triggers.");
    }
  };

  // Dropdown selection for active Tender context
  const handleTenderContextChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const tId = e.target.value;
    const found = tenders.find(t => t.id === tId);
    if (found) {
      onTenderSelect(found);
      onLogAudit("Switched Tender Context", `Timeline loaded for '${found.title}'.`);
    }
  };

  // Reset to default template
  const handleResetTimeline = () => {
    const activeTId = selectedTender ? selectedTender.id : (tenders[0]?.id || "general");
    const defaults = generateDefaultMilestones(activeTId);
    const verified = checkAndApplyOverdue(defaults, isAutoOverdue);
    saveMilestonesState(verified);
    onLogAudit("Reset Tender Timeline", `Re-generated pristine statutory timeline template for current opportunity.`);
  };

  // Reorder via up/down arrows
  const handleMoveMilestone = (index: number, direction: "up" | "down") => {
    const newItems = [...milestones];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    
    if (targetIndex < 0 || targetIndex >= newItems.length) return;
    
    // Swap order values
    const tempOrder = newItems[index].order;
    newItems[index].order = newItems[targetIndex].order;
    newItems[targetIndex].order = tempOrder;

    saveMilestonesState(newItems);
    onLogAudit("Milestone Reordered", `Shifted milestone '${newItems[index].title}' ${direction}.`);
  };

  // HTML5 Drag & Drop Handlers
  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedItemId(id);
    e.dataTransfer.effectAllowed = "move";
    // For firefox support
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    if (draggedItemId !== id) {
      setDragOverItemId(id);
    }
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedItemId || draggedItemId === targetId) return;

    const sourceIndex = milestones.findIndex(m => m.id === draggedItemId);
    const targetIndex = milestones.findIndex(m => m.id === targetId);

    if (sourceIndex === -1 || targetIndex === -1) return;

    const updated = [...milestones];
    const [draggedItem] = updated.splice(sourceIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);

    // Re-assign order keys based on new index positions
    const final = updated.map((item, idx) => ({
      ...item,
      order: idx + 1
    }));

    saveMilestonesState(final);
    onLogAudit(
      "Drag-and-Drop Timeline Reorder", 
      `Dragged and rearranged milestone sequence visually from position ${sourceIndex + 1} to ${targetIndex + 1}.`
    );
    
    setDraggedItemId(null);
    setDragOverItemId(null);
  };

  const handleDragEnd = () => {
    setDraggedItemId(null);
    setDragOverItemId(null);
  };

  // Delete milestone
  const handleDeleteMilestone = (id: string, title: string) => {
    const filtered = milestones.filter(m => m.id !== id).map((m, idx) => ({
      ...m,
      order: idx + 1
    }));
    saveMilestonesState(filtered);
    onLogAudit("Deleted Timeline Milestone", `Removed milestone task: '${title}' from SLA timeline tracker.`);
  };

  // Open modal for Adding
  const handleOpenAddModal = () => {
    setModalMode("add");
    setEditingId(null);
    setFormTitle("");
    setFormOwner("Thabo Molefe");
    setFormDueDate(TODAY_STR);
    setFormPriority("Medium");
    setFormStatus("Pending");
    setFormDuration("1 Day");
    setShowModal(true);
  };

  // Open modal for Editing
  const handleOpenEditModal = (m: TimelineMilestone) => {
    setModalMode("edit");
    setEditingId(m.id);
    setFormTitle(m.title);
    setFormOwner(m.owner);
    setFormDueDate(m.dueDate);
    setFormPriority(m.priority);
    setFormStatus(m.status);
    setFormDuration(m.estimatedDuration);
    setShowModal(true);
  };

  // Save Modal Form (handles both add and edit)
  const handleSaveModalForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    let updatedList = [...milestones];

    if (modalMode === "edit" && editingId) {
      updatedList = updatedList.map(m => m.id === editingId ? {
        ...m,
        title: formTitle,
        owner: formOwner,
        dueDate: formDueDate,
        priority: formPriority,
        status: formStatus,
        estimatedDuration: formDuration
      } : m);
      onLogAudit("Updated Timeline Milestone", `Modified properties of milestone: '${formTitle}'.`);
    } else {
      const newId = `m-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const newMilestone: TimelineMilestone = {
        id: newId,
        title: formTitle,
        owner: formOwner,
        dueDate: formDueDate,
        priority: formPriority,
        status: formStatus,
        estimatedDuration: formDuration,
        order: milestones.length + 1
      };
      updatedList.push(newMilestone);
      onLogAudit("Created Timeline Milestone", `Appended new milestone task: '${formTitle}' assigned to ${formOwner}.`);
    }

    const verified = checkAndApplyOverdue(updatedList, isAutoOverdue);
    saveMilestonesState(verified);
    setShowModal(false);
  };

  // Single milestone status click toggler for fast status update
  const handleQuickStatusCycle = (id: string, currentStatus: TimelineMilestone["status"]) => {
    const statuses: Array<TimelineMilestone["status"]> = ["Pending", "In Progress", "Completed", "Overdue"];
    const currentIndex = statuses.indexOf(currentStatus);
    const nextIndex = (currentIndex + 1) % statuses.length;
    const nextStatus = statuses[nextIndex];

    const updated = milestones.map(m => m.id === id ? { ...m, status: nextStatus } : m);
    saveMilestonesState(updated);
    onLogAudit("Quick Status Switched", `Toggled milestone status directly in live timeline to '${nextStatus}'.`);
  };

  // Visual helper flags
  const currentTender = selectedTender || tenders[0];

  return (
    <div className="space-y-6">
      
      {/* Upper Control Bar / Header Context Selector */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-brand-blue/10 text-brand-blue rounded-lg shrink-0">
              <ListTodo className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="text-sm font-black text-slate-800">Timeline Management Cockpit</h2>
              <p className="text-[10.5px] text-slate-400">Interactive bid lifecycle builder with drag re-ordering and active SLA milestone trackers.</p>
            </div>
          </div>
        </div>

        {/* Action Widgets */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          
          {/* Active Tender Dropdown */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-600 font-bold">
            <label htmlFor="tender-scope-selector" className="text-slate-400 shrink-0">Tender Scope:</label>
            <select
              id="tender-scope-selector"
              value={selectedTenderId}
              onChange={handleTenderContextChange}
              className="bg-transparent font-extrabold text-slate-800 focus:outline-hidden cursor-pointer"
            >
              {tenders.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.organization} - {t.number}
                </option>
              ))}
            </select>
          </div>

          {/* New Milestone Button */}
          <button
            onClick={handleOpenAddModal}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
            id="add-milestone-btn"
          >
            <Plus className="h-4 w-4" /> Add Milestone
          </button>

          {/* Reset Template */}
          <button
            onClick={handleResetTimeline}
            className="p-2 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-700 border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-all"
            title="Reset to Default SLA Milestone Sequence Template"
            id="reset-timeline-btn"
          >
            <RefreshCw className="h-4 w-4" />
          </button>

        </div>
      </div>

      {/* Auto-Overdue Engine Guard Status Bar */}
      <div className="bg-[#0F172A] text-slate-100 rounded-2xl p-4 border border-slate-800 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-xl border ${
            isAutoOverdue 
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
              : "bg-slate-800 text-slate-400 border-slate-700"
          }`}>
            <ShieldCheck className="h-4.5 w-4.5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-black text-white">Continuous Overdue Audit Engine</h3>
              <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                isAutoOverdue ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-400"
              }`}>
                {isAutoOverdue ? "ACTIVE" : "STANDBY"}
              </span>
            </div>
            <p className="text-[10.5px] text-slate-400 mt-0.5">
              Active Date Anchor: <strong className="text-slate-200">{TODAY_STR}</strong>. 
              {isAutoOverdue 
                ? " Any task past due date that is not completed is instantly aligned to 'Overdue' to prevent penalty risks."
                : " Automatic threshold matching is currently bypassed. Milestones will retain manual status."
              }
            </p>
          </div>
        </div>

        {/* Toggle switch */}
        <button
          onClick={handleToggleAutoOverdue}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer border transition-all ${
            isAutoOverdue
              ? "bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-500"
              : "bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200"
          }`}
          id="toggle-overdue-engine-btn"
        >
          {isAutoOverdue ? "Disable Auto-Overdue" : "Enable Auto-Overdue"}
        </button>
      </div>

      {/* Tender Brief Summary Card */}
      {currentTender && (
        <div className="bg-gradient-to-br from-blue-50/30 to-slate-50/50 p-4.5 rounded-2xl border border-blue-100/50 flex flex-col sm:flex-row justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[9px] font-extrabold text-blue-500 uppercase tracking-widest block">Active Bid Reference</span>
            <h3 className="text-sm font-black text-slate-800">{currentTender.title}</h3>
            <p className="text-[11px] text-slate-500 font-medium">
              Organization: <strong>{currentTender.organization}</strong> • Official Deadline: <strong className="text-slate-700">{currentTender.deadline}</strong>
            </p>
          </div>
          <div className="flex items-center gap-2 sm:self-center bg-white border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 shadow-xs shrink-0">
            <Clock className="h-4 w-4 text-brand-blue" />
            <span>SLA Workload Hours: {currentTender.estHours || 48} Hrs</span>
          </div>
        </div>
      )}

      {/* Main Interactive Interactive Timeline Board */}
      <div className="space-y-3 relative">
        
        {/* Continuous Left Vertical Connecting line */}
        <div className="absolute left-6 sm:left-8 top-8 bottom-8 w-1 bg-slate-200/80 rounded-full z-0" />

        {milestones.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-3">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
              <Calendar className="h-6 w-6 text-slate-400" />
            </div>
            <h3 className="text-xs font-black text-slate-700">No Timeline Milestones</h3>
            <p className="text-slate-400 text-[11px] max-w-sm mx-auto">Click 'Add Milestone' or 'Reset' to populate a new dynamic timeline template for this procurement.</p>
          </div>
        ) : (
          milestones.map((m, index) => {
            
            // Layout status style elements
            let statusColor = "bg-amber-100 text-amber-700 border-amber-200";
            let statusBadge = "bg-amber-50 text-amber-700 border-amber-200";
            let indicatorBg = "bg-amber-500 ring-amber-100";
            
            if (m.status === "Completed") {
              statusColor = "bg-emerald-100 text-emerald-800 border-emerald-200";
              statusBadge = "bg-emerald-50 text-emerald-700 border-emerald-200";
              indicatorBg = "bg-emerald-500 ring-emerald-100";
            } else if (m.status === "In Progress") {
              statusColor = "bg-blue-100 text-blue-800 border-blue-200";
              statusBadge = "bg-blue-50/50 text-blue-700 border-blue-200";
              indicatorBg = "bg-blue-500 ring-blue-100";
            } else if (m.status === "Overdue") {
              statusColor = "bg-rose-100 text-rose-800 border-rose-200";
              statusBadge = "bg-rose-50 text-rose-600 border-rose-200";
              indicatorBg = "bg-rose-500 ring-rose-100 animate-pulse";
            }

            // Priority colors
            let priorityBadge = "bg-slate-100 text-slate-600 border-slate-200";
            if (m.priority === "High") {
              priorityBadge = "bg-rose-100/55 text-rose-700 border-rose-200/60";
            } else if (m.priority === "Medium") {
              priorityBadge = "bg-amber-100/55 text-amber-700 border-amber-200/60";
            }

            const isDragged = m.id === draggedItemId;
            const isOver = m.id === dragOverItemId;

            return (
              <div 
                key={m.id}
                draggable={true}
                onDragStart={(e) => handleDragStart(e, m.id)}
                onDragOver={(e) => handleDragOver(e, m.id)}
                onDrop={(e) => handleDrop(e, m.id)}
                onDragEnd={handleDragEnd}
                className={`flex gap-4 sm:gap-6 items-start relative group transition-all duration-150 ${
                  isDragged ? "opacity-35 scale-[0.98]" : ""
                } ${
                  isOver ? "border-t-2 border-dashed border-brand-blue/60 pt-4" : ""
                }`}
                id={`timeline-card-${m.id}`}
              >
                
                {/* Node Indicator with number */}
                <div 
                  className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-2 font-black text-xs z-10 transition-all cursor-grab active:cursor-grabbing relative bg-white shadow-xs ${
                    m.status === "Completed" 
                      ? "border-emerald-500 text-emerald-600" 
                      : m.status === "Overdue"
                        ? "border-rose-500 text-rose-600 animate-pulse"
                        : "border-slate-300 text-slate-700 hover:border-brand-blue"
                  }`}
                  title="Drag and drop circular indicator to rearrange timeline milestones manually!"
                >
                  <span className="group-hover:hidden">{index + 1}</span>
                  <GripVertical className="h-3.5 w-3.5 text-slate-400 hidden group-hover:block" />
                  
                  {/* Status Ring Anchor */}
                  <span className={`absolute -right-1 -top-1 w-3.5 h-3.5 rounded-full ring-2 ring-white ${indicatorBg}`} />
                </div>

                {/* Milestone Detail Card */}
                <div className={`flex-1 bg-white border rounded-2xl p-4 sm:p-5 shadow-xs transition-all hover:shadow-md ${
                  m.status === "Overdue" 
                    ? "border-rose-200 bg-rose-50/5" 
                    : m.status === "Completed"
                      ? "border-emerald-100 bg-emerald-50/5"
                      : "border-slate-200"
                }`}>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    
                    {/* Header info */}
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-extrabold text-xs sm:text-sm text-slate-800 truncate" title={m.title}>
                          {m.title}
                        </h4>
                        
                        {/* Status tag */}
                        <button
                          onClick={() => handleQuickStatusCycle(m.id, m.status)}
                          className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md border uppercase tracking-wider cursor-pointer hover:scale-105 active:scale-95 transition-all ${statusBadge}`}
                          title="Click to toggle status rapidly"
                        >
                          {m.status}
                        </button>

                        {/* Priority tag */}
                        <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md border uppercase tracking-wider ${priorityBadge}`}>
                          {m.priority} Priority
                        </span>
                      </div>

                      {/* Owner details */}
                      <div className="flex items-center gap-3 text-[10.5px] text-slate-400">
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3 text-slate-300" />
                          Owner: <strong className="text-slate-600">{m.owner}</strong>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3 text-slate-300" />
                          Duration: <strong className="text-slate-600">{m.estimatedDuration}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Operational Action buttons (Edit, Delete, Move Up/Down) */}
                    <div className="flex items-center gap-1 self-start sm:self-center shrink-0">
                      
                      {/* Move Up */}
                      <button
                        onClick={() => handleMoveMilestone(index, "up")}
                        disabled={index === 0}
                        className={`p-1.5 rounded-lg border text-slate-400 hover:text-slate-700 transition-all ${
                          index === 0 ? "opacity-25 cursor-not-allowed" : "hover:bg-slate-50 cursor-pointer"
                        }`}
                        title="Move Milestone Up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>

                      {/* Move Down */}
                      <button
                        onClick={() => handleMoveMilestone(index, "down")}
                        disabled={index === milestones.length - 1}
                        className={`p-1.5 rounded-lg border text-slate-400 hover:text-slate-700 transition-all ${
                          index === milestones.length - 1 ? "opacity-25 cursor-not-allowed" : "hover:bg-slate-50 cursor-pointer"
                        }`}
                        title="Move Milestone Down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>

                      {/* Edit */}
                      <button
                        onClick={() => handleOpenEditModal(m)}
                        className="p-1.5 border border-slate-200 rounded-lg text-slate-400 hover:text-brand-blue hover:bg-slate-50 cursor-pointer transition-all"
                        title="Modify Milestone Configuration"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => handleDeleteMilestone(m.id, m.title)}
                        className="p-1.5 border border-slate-200 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer transition-all"
                        title="Remove Milestone Task"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>

                    </div>

                  </div>

                  {/* Lower metadata and date progress summary */}
                  <div className="pt-2.5 flex flex-wrap items-center justify-between gap-2.5 text-[11px]">
                    <div className="flex items-center gap-1.5 text-slate-500 font-semibold">
                      <Calendar className={`h-3.5 w-3.5 shrink-0 ${m.status === "Overdue" ? "text-rose-500 animate-bounce" : "text-brand-blue"}`} />
                      <span>Due Date Threshold:</span>
                      <strong className={`font-black ${
                        m.status === "Overdue" ? "text-rose-600" : "text-slate-800"
                      }`}>
                        {m.dueDate === TODAY_STR ? "Today (12 July 2026)" : m.dueDate === getDateOffset(1) ? "Tomorrow" : m.dueDate}
                      </strong>
                    </div>

                    {/* Progress slider bar reflection */}
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Process status:</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${statusColor}`}>
                        {m.status === "Completed" ? "Completed" : m.status === "In Progress" ? "In Progress" : m.status === "Overdue" ? "Penalty Flagged" : "Scheduled"}
                      </span>
                    </div>
                  </div>

                </div>

              </div>
            );
          })
        )}

      </div>

      {/* AI Assurance Advice Footer */}
      <div className="p-4 bg-slate-100 rounded-2xl border border-slate-200 flex items-start gap-2.5 leading-normal text-[10.5px] text-slate-500">
        <Sparkles className="h-4.5 w-4.5 text-brand-blue shrink-0 animate-bounce" />
        <div>
          <strong>AI Proactive Governance:</strong> Re-ordering milestones automatically rearranges operational pipeline deadlines. Our <strong>Continuous Overdue Auditor</strong> operates automatically based on client system date <strong>{TODAY_STR}</strong>. Ensure all critical statutory milestones are completed 48 hours before official portal closure.
        </div>
      </div>

      {/* Unified Milestone Add/Edit Dialog Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-150">
            
            {/* Modal Header */}
            <div className="bg-[#0F172A] text-white p-5 flex justify-between items-center border-b border-slate-950">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-400 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-sm text-white">
                    {modalMode === "add" ? "Create Custom Timeline Milestone" : "Configure Timeline Milestone"}
                  </h3>
                  <p className="text-[10px] text-slate-400">Specify owner, due date and priority to align statutory checks</p>
                </div>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-white bg-slate-800/50 p-1.5 rounded-lg border border-slate-800 cursor-pointer"
              >
                <Plus className="h-4 w-4 rotate-45" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSaveModalForm} className="p-6 space-y-4">
              
              {/* Title input */}
              <div className="space-y-1.5">
                <label htmlFor="form-milestone-title" className="text-[10.5px] font-extrabold text-slate-400 uppercase tracking-wider block">Milestone Title</label>
                <input 
                  id="form-milestone-title"
                  type="text" 
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Technical Proposal Assembly"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:bg-white focus:ring-2 focus:ring-brand-blue/20 outline-hidden text-slate-800"
                  required
                />
              </div>

              {/* Owner Selector */}
              <div className="grid grid-cols-2 gap-4">
                
                <div className="space-y-1.5">
                  <label htmlFor="form-milestone-owner" className="text-[10.5px] font-extrabold text-slate-400 uppercase tracking-wider block">Assignee Owner</label>
                  <select 
                    id="form-milestone-owner"
                    value={formOwner}
                    onChange={(e) => setFormOwner(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-hidden text-slate-800 cursor-pointer"
                  >
                    {DEFAULT_TEAM_MEMBERS.map(member => (
                      <option key={member.name} value={member.name}>
                        {member.name} ({member.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="form-milestone-duration" className="text-[10.5px] font-extrabold text-slate-400 uppercase tracking-wider block">Estimated Duration</label>
                  <input 
                    id="form-milestone-duration"
                    type="text" 
                    value={formDuration}
                    onChange={(e) => setFormDuration(e.target.value)}
                    placeholder="e.g. 1.5 Days, 4 Hours"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:bg-white focus:ring-2 focus:ring-brand-blue/20 outline-hidden text-slate-800"
                    required
                  />
                </div>

              </div>

              {/* Due Date Picker */}
              <div className="grid grid-cols-2 gap-4">
                
                <div className="space-y-1.5">
                  <label htmlFor="form-milestone-duedate" className="text-[10.5px] font-extrabold text-slate-400 uppercase tracking-wider block">Due Date Threshold</label>
                  <input 
                    id="form-milestone-duedate"
                    type="date" 
                    value={formDueDate}
                    onChange={(e) => setFormDueDate(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-hidden text-slate-800 cursor-pointer"
                    required
                  />
                  <span className="text-[9px] text-slate-400 font-bold block mt-1">Today Anchor: 2026-07-12</span>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="form-milestone-priority" className="text-[10.5px] font-extrabold text-slate-400 uppercase tracking-wider block">Critical Priority</label>
                  <select 
                    id="form-milestone-priority"
                    value={formPriority}
                    onChange={(e) => setFormPriority(e.target.value as "High" | "Medium" | "Low")}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-hidden text-slate-800 cursor-pointer"
                  >
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                  </select>
                </div>

              </div>

              {/* Status Selector */}
              <div className="space-y-1.5">
                <label htmlFor="form-milestone-status" className="text-[10.5px] font-extrabold text-slate-400 uppercase tracking-wider block">Milestone Status</label>
                <div className="grid grid-cols-4 gap-2">
                  {(["Pending", "In Progress", "Completed", "Overdue"] as const).map(s => {
                    let btnStyle = "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700";
                    if (formStatus === s) {
                      if (s === "Completed") btnStyle = "bg-emerald-600 border-emerald-500 text-white";
                      else if (s === "In Progress") btnStyle = "bg-blue-600 border-blue-500 text-white";
                      else if (s === "Overdue") btnStyle = "bg-rose-600 border-rose-500 text-white";
                      else btnStyle = "bg-amber-600 border-amber-500 text-white";
                    }
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setFormStatus(s)}
                        className={`py-2 rounded-xl text-[10px] font-extrabold uppercase border cursor-pointer transition-all ${btnStyle}`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                  id="save-milestone-btn"
                >
                  {modalMode === "add" ? "Save Milestone" : "Apply Updates"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
