export interface KeyStaff {
  name: string;
  role: string;
  skills: string[];
}

export interface PastProject {
  client: string;
  projectTitle: string;
  year: string;
  value: string;
  description: string;
  outcome: string;
}

export interface CompanyProfile {
  name: string;
  industry: string;
  website: string;
  country: string;
  companySize: string;
  businessEmail: string;
  logoUrl?: string;
  companyOverview: string;
  services: string[];
  technicalCapabilities: string[];
  certifications: string[];
  pastProjects: PastProject[];
  keyStaff: KeyStaff[];
}

export type SectorType = "Government" | "Municipal" | "Private Sector" | "Freelancer Platform";

export interface Tender {
  id: string;
  title: string;
  number: string;
  organization: string;
  location: string;
  province?: string;
  country: string;
  department?: string;
  municipality?: string;
  deadline: string;
  budget: string;
  requiredDocuments: string[];
  evaluationCriteria: string;
  eligibilityRequirements: string;
  mandatoryMeetings?: string;
  riskLevel: "Low" | "Medium" | "High";
  estHours: number;
  status: "Open" | "Saved" | "Under Review" | "Submitted" | "Won" | "Lost";
  category: string;
  sector: SectorType;
  aiScore: number;
  aiSummary?: string;
}

export interface TenderRisk {
  title: string;
  level: "High" | "Medium" | "Low";
  description: string;
}

export interface TenderAnalysis {
  summary: string;
  simpleRequirements: string[];
  mandatoryDocuments: string[];
  missingInformation: string[];
  risks: TenderRisk[];
  probabilityOfSuccess: number;
  recommendation: string;
  confidenceExplanation: string;
  opportunityScore?: number;
  winProbability?: number;
  confidenceLevel?: number;
  difficulty?: "Easy" | "Medium" | "Hard" | string;
  estimatedHours?: number;
  estimatedRevenue?: string;
  reasons?: Array<{ text: string; type: "pro" | "con" }>;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  user: string;
  userEmail: string;
  action: string;
  detail: string;
}

export interface BidProposal {
  tenderId: string;
  sections: {
    "Executive Summary"?: string;
    "Company Profile"?: string;
    "Methodology"?: string;
    "Technical Proposal"?: string;
    "Pricing Narrative"?: string;
    "Project Timeline"?: string;
    "Risk Management"?: string;
    "Quality Assurance"?: string;
    "Conclusion"?: string;
  };
  status: "Draft" | "Review" | "Approved";
  lastEdited: string;
  auditTrail: AuditEntry[];
}

export interface UploadedDocument {
  id: string;
  name: string;
  size: string;
  mimeType: string;
  uploadDate: string;
  tag: string;
  version: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: "deadline" | "meeting" | "review" | "clarification";
  tenderId: string;
  isReminder: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "success" | "warning" | "info" | "error";
  date: string;
  read: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Administrator" | "Bid Manager" | "Reviewer" | "Finance" | "Technical Writer" | "Executive";
  avatar: string;
}

export interface BidTask {
  id: string;
  title: string;
  assignedTo: string; // TeamMember id
  dueDate: string;
  status: "Todo" | "In Progress" | "Done";
  tenderId: string;
}

export interface BidComment {
  id: string;
  text: string;
  authorName: string;
  authorRole: string;
  timestamp: string;
  section: string;
}

export interface SecurityLog {
  id: string;
  user: string;
  email: string;
  action: string;
  timestamp: string;
  ipAddress: string;
  status: "Success" | "Flagged";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface TimelineMilestone {
  id: string;
  title: string;
  owner: string;
  dueDate: string;
  priority: "High" | "Medium" | "Low";
  status: "Completed" | "In Progress" | "Pending" | "Overdue";
  estimatedDuration: string;
  order: number;
}


