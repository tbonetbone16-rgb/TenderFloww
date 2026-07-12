import { Tender, TeamMember, UploadedDocument, CalendarEvent, Notification, SecurityLog } from "./types";

export const SAMPLE_TENDERS: Tender[] = [
  {
    id: "tend-101",
    title: "National Digital Health Records Modernization System",
    number: "NDOH/IT-2026/089",
    organization: "National Department of Health",
    location: "Pretoria, Gauteng",
    province: "Gauteng",
    country: "South Africa",
    department: "Information Technology Procurement Unit",
    deadline: "2026-08-15",
    budget: "R45,000,000",
    requiredDocuments: [
      "SARS Tax Compliance Pin",
      "CIPC Company Registration",
      "B-BBEE Level 1 Certificate/Affidavit",
      "Proof of COIDA Registration",
      "3x Client Reference Letters (Health Projects)",
      "ISO/IEC 27001 Security Certification"
    ],
    evaluationCriteria: "80/20 Preference Point System. 80 points for price, 20 points for B-BBEE contributor level. Minimum functionality score threshold: 75/100.",
    eligibilityRequirements: "Sole proprietary or joint ventures. Minimum 5 years active company history. Verified past completion of projects exceeding R10M value.",
    mandatoryMeetings: "Mandatory briefing session: 2026-07-22 at Department Auditorium, Civitas Building, Pretoria.",
    riskLevel: "High",
    estHours: 120,
    status: "Open",
    category: "Information Technology",
    sector: "Government",
    aiScore: 88,
    aiSummary: "High-value health modernization tender. Aligns perfectly with our core expertise in systems integration and enterprise security. The mandatory briefing on July 22 is an essential gateway."
  },
  {
    id: "tend-102",
    title: "Municipal Water Network Telemetry & Smart Meter Deployment",
    number: "MUNIC-WTR/2026-04",
    organization: "City of Cape Town Municipality",
    location: "Cape Town, Western Cape",
    province: "Western Cape",
    country: "South Africa",
    municipality: "City of Cape Town Metro",
    deadline: "2026-07-30",
    budget: "R18,500,000",
    requiredDocuments: [
      "SARS Tax Compliance Status Pin",
      "CIPC Company Registration Certificate",
      "COIDA Good Standing Certificate",
      "B-BBEE Level 1/2 Verification Certificate",
      "ECSA Professional Engineering Registration Certificate",
      "2x Municipal Client Letters of Reference"
    ],
    evaluationCriteria: "90/10 Preference Point System. 90 points for price, 10 points for Specific Goals (B-BBEE/Local Enterprise). Functionality threshold: 80 points.",
    eligibilityRequirements: "Registered contractors with CIDB Grading level 6CE or higher. Adherence to 30% local sub-contracting empowerment policies.",
    mandatoryMeetings: "Virtual Microsoft Teams briefing: 2026-07-16 at 10:00 AM. Link will be distributed to registered bidders.",
    riskLevel: "Medium",
    estHours: 85,
    status: "Saved",
    category: "Engineering & Utilities",
    sector: "Municipal",
    aiScore: 74,
    aiSummary: "Medium-risk engineering tender. Requires ECSA engineering certifications and a CIDB Grading level 6CE. Since our primary registration is IT & Integration, a joint-venture with a structural utility firm is recommended."
  },
  {
    id: "tend-103",
    title: "Enterprise Cybersecurity Auditing & Vulnerability Controls",
    number: "SEC-CORP-099",
    organization: "Apex Financial Holdings",
    location: "Sandton, Johannesburg",
    province: "Gauteng",
    country: "South Africa",
    department: "Risk Management & Cyber Advisory Board",
    deadline: "2026-07-25",
    budget: "R6,200,000",
    requiredDocuments: [
      "Company Profile & Tech Stack Overview",
      "Tax Compliance Status Report",
      "CIPC Active Registration",
      "CISSP / CISM Lead Auditor Credentials",
      "3x Financial Sector References"
    ],
    evaluationCriteria: "Technical methodology compliance (40%), Lead personnel experience (30%), Competitive commercial structure (30%).",
    eligibilityRequirements: "Independent auditing bodies only. No active advisory or maintenance relationship with Apex Holdings during previous 12 months.",
    mandatoryMeetings: "Non-mandatory technical Q&A session on Microsoft Teams: 2026-07-15 at 14:00.",
    riskLevel: "Low",
    estHours: 40,
    status: "Under Review",
    category: "Professional Services",
    sector: "Private Sector",
    aiScore: 94,
    aiSummary: "Low-risk, high-profit advisory tender. Perfect alignment. Our technical capabilities, certified audit specialists (CISM/CISSP), and banking sector references score we extremely highly."
  },
  {
    id: "tend-104",
    title: "Regional Cloud Infrastructure Hosting & Disaster Recovery Site",
    number: "SITA/RFB-2026-10",
    organization: "State Information Technology Agency (SITA)",
    location: "Centurion, Gauteng",
    province: "Gauteng",
    country: "South Africa",
    department: "Cloud Hosting and Data Center Services",
    deadline: "2026-09-02",
    budget: "R32,000,000",
    requiredDocuments: [
      "SITA Accredited Partner Certificate",
      "SARS Valid Tax Pin",
      "CIPC Registration Document",
      "Tier 3 Data Center Verification Certificate",
      "ISO/IEC 27001 Data Security Audit Proof"
    ],
    evaluationCriteria: "80/20 preference system. Strict technical validation checklist. 100% compliance required on SITA hosting framework schedules.",
    eligibilityRequirements: "Bidders must hold active SITA accreditation. Data sovereignty compliance: cloud nodes must reside inside South Africa.",
    mandatoryMeetings: "Physical briefing at SITA Auditorium, Centurion: 2026-08-04 at 11:00 AM.",
    riskLevel: "High",
    estHours: 150,
    status: "Open",
    category: "Information Technology",
    sector: "Government",
    aiScore: 81,
    aiSummary: "Strategic long-term contract. High security demands. SITA accreditation is a hard gateway. We must verify our hosting partners' current SITA clearance."
  },
  {
    id: "tend-105",
    title: "SaaS Enterprise ERP Integration and Advisory Services",
    number: "MUNIC-ERP-22",
    organization: "Manguang Metropolitan Municipality",
    location: "Bloemfontein, Free State",
    province: "Free State",
    country: "South Africa",
    deadline: "2026-07-14",
    budget: "R9,500,000",
    requiredDocuments: [
      "SARS PIN",
      "CIPC Registration Certificate",
      "B-BBEE Verification Affidavit",
      "Municipal Account Status (Good Standing)",
      "Oracle/SAP Integration Partner Credentials"
    ],
    evaluationCriteria: "80/20 Preference Score. Minimum functionality bar: 80 points. Mandatory oral presentations for shortlisted bidders.",
    eligibilityRequirements: "Certified integration partners with proven municipal mSCOA compliance expertise.",
    mandatoryMeetings: "Completed 2026-06-28. Site visit completed.",
    riskLevel: "Medium",
    estHours: 70,
    status: "Won",
    category: "Information Technology",
    sector: "Municipal",
    aiScore: 80,
    aiSummary: "Tender already awarded and won by our firm! Milestone tracking and active SLAs are currently underway."
  }
];

export const SAMPLE_TEAM: TeamMember[] = [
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
  }
];

export const SAMPLE_DOCUMENTS: UploadedDocument[] = [
  {
    id: "doc-1",
    name: "SARS_Tax_Compliance_Status_Pin_2026.pdf",
    size: "420 KB",
    mimeType: "application/pdf",
    uploadDate: "2026-07-02",
    tag: "Tax Clearance",
    version: 2
  },
  {
    id: "doc-2",
    name: "CIPC_Company_Registration_Certificate_CoR39.pdf",
    size: "1.2 MB",
    mimeType: "application/pdf",
    uploadDate: "2026-07-01",
    tag: "Company Registration",
    version: 1
  },
  {
    id: "doc-3",
    name: "BBBEE_Sworn_Affidavit_Level_1_Signed.pdf",
    size: "680 KB",
    mimeType: "application/pdf",
    uploadDate: "2026-07-05",
    tag: "B-BBEE Documentation",
    version: 1
  },
  {
    id: "doc-4",
    name: "ISO_9001_Quality_Management_Certificate.pdf",
    size: "1.8 MB",
    mimeType: "application/pdf",
    uploadDate: "2026-06-15",
    tag: "Accreditations",
    version: 1
  },
  {
    id: "doc-5",
    name: "Professional_Indemnity_Insurance_R10M_Cover.pdf",
    size: "540 KB",
    mimeType: "application/pdf",
    uploadDate: "2026-07-08",
    tag: "Insurance Certificates",
    version: 1
  }
];

export const SAMPLE_EVENTS: CalendarEvent[] = [
  {
    id: "ev-1",
    title: "Apex Technical Q&A Microsoft Teams Session",
    date: "2026-07-15",
    type: "clarification",
    tenderId: "tend-103",
    isReminder: true
  },
  {
    id: "ev-2",
    title: "Cape Town Smart Water Virtual Briefing Session",
    date: "2026-07-16",
    type: "meeting",
    tenderId: "tend-102",
    isReminder: true
  },
  {
    id: "ev-3",
    title: "National Health Briefing - Physical Attendance Required",
    date: "2026-07-22",
    type: "meeting",
    tenderId: "tend-101",
    isReminder: true
  },
  {
    id: "ev-4",
    title: "Apex Advisory Bid Final Submission",
    date: "2026-07-25",
    type: "deadline",
    tenderId: "tend-103",
    isReminder: false
  },
  {
    id: "ev-5",
    title: "Cape Town Smart Water Bid Deadline",
    date: "2026-07-30",
    type: "deadline",
    tenderId: "tend-102",
    isReminder: false
  },
  {
    id: "ev-6",
    title: "National Health System Bid Submission Deadline",
    date: "2026-08-15",
    type: "deadline",
    tenderId: "tend-101",
    isReminder: false
  }
];

export const SAMPLE_NOTIFICATIONS: Notification[] = [
  {
    id: "notif-1",
    title: "Critical Briefing Approaching",
    message: "Mandatory virtual briefing for 'Cape Town Water Telemetry' starts on July 16 at 10:00 AM.",
    type: "warning",
    date: "2026-07-11",
    read: false
  },
  {
    id: "notif-2",
    title: "SITA Cloud RFP Found",
    message: "Our intelligence engine crawled a new SITA hosting opportunity with an 81% alignment rate.",
    type: "info",
    date: "2026-07-10",
    read: false
  },
  {
    id: "notif-3",
    title: "Proposal Section Complete",
    message: "Sarah Jenkins completed draft narrative for Apex Cybersecurity methodology.",
    type: "success",
    date: "2026-07-09",
    read: true
  },
  {
    id: "notif-4",
    title: "SARS Compliance Verified",
    message: "Your SARS Tax Pin has been verified successfully against national procurement database APIs.",
    type: "success",
    date: "2026-07-08",
    read: true
  }
];

export const SAMPLE_SECURITY_LOGS: SecurityLog[] = [
  {
    id: "log-1",
    user: "Thabo Molefe",
    email: "thabomolefe95@gmail.com",
    action: "Company Setup Wizard executed and validated",
    timestamp: "2026-07-11T07:15:30Z",
    ipAddress: "192.168.1.101",
    status: "Success"
  },
  {
    id: "log-2",
    user: "Jane Smith",
    email: "jane.smith@tenderforce.co.za",
    action: "SARS Tax Status Pin document uploaded & SHA256 hashed",
    timestamp: "2026-07-11T06:40:12Z",
    ipAddress: "192.168.1.102",
    status: "Success"
  },
  {
    id: "log-3",
    user: "System Vault",
    email: "system@tenderforce.co.za",
    action: "Automatic 12-hour encrypted backup executed successfully",
    timestamp: "2026-07-11T00:00:00Z",
    ipAddress: "10.0.4.15",
    status: "Success"
  },
  {
    id: "log-4",
    user: "External Monitor",
    email: "audit-bot@sars.gov.za",
    action: "Third-party validation request for Tax Clearance certificate",
    timestamp: "2026-07-10T23:14:02Z",
    ipAddress: "164.12.98.4",
    status: "Success"
  }
];

export const SAMPLE_COMPANY_PROFILE: any = {
  name: "TenderForce South Africa (Pty) Ltd",
  industry: "Information Technology & Systems Integration",
  website: "https://www.tenderforce.co.za",
  country: "South Africa",
  companySize: "51-200 employees",
  businessEmail: "info@tenderforce.co.za",
  companyOverview: "TenderForce is a premier technology integrator specializing in municipal infrastructure modernization, secure cloud hosting, and enterprise cybersecurity audits. Established in 2018, we hold multiple ISO/IEC accreditations and serve major private and public enterprises.",
  services: [
    "Enterprise Security Audits",
    "Smart Meter Telemetry Solutions",
    "Cloud Disaster Recovery Hosting",
    "Custom Software Engineering"
  ],
  technicalCapabilities: [
    "Active Directory & Zero Trust Auditing",
    "LPWAN Municipal Smart Meter Integration",
    "PCI-DSS & ISO/IEC 27001 Compliance Mapping",
    "SITA accredited virtualization"
  ],
  certifications: [
    "B-BBEE Level 1 Contributor Affidavit",
    "ISO/IEC 27001 Security Standard Pin",
    "SARS Tax Status PIN: Verified",
    "COIDA Letter of Good Standing"
  ],
  pastProjects: [
    {
      client: "Manguang Metropolitan Municipality",
      projectTitle: "SaaS Enterprise ERP Integration",
      year: "2024",
      value: "R9,500,000",
      description: "Successfully modernized and unified separate legacy service ledgers into a secure SAP cloud instance under full mSCOA alignment.",
      outcome: "Delivered 14 days ahead of scheduled timeline. Zero operational downtime during database migration. Clean audit certificate issued."
    },
    {
      client: "Gauteng Treasury Department",
      projectTitle: "Active Directory Governance Audit",
      year: "2023",
      value: "R4,100,000",
      description: "Conducted exhaustive cybersecurity posture evaluation and privilege access management overhaul for 12,000 corporate network nodes.",
      outcome: "Reduced identity-related security flags by 94%. Earned full advisory compliance rating."
    }
  ],
  keyStaff: [
    {
      name: "Thabo Molefe",
      role: "Lead Systems Architect & CISM",
      skills: ["Zero Trust Design", "Identity Architecture", "Government Security Protocols"]
    },
    {
      name: "Elena Rostova",
      role: "Head of Project Delivery",
      skills: ["PRINCE2 Methodology", "Financial Auditing", "Risk Registers"]
    }
  ]
};

