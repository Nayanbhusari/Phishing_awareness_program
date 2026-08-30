export type NavigationTab =
  | "curriculum"
  | "presentation"
  | "simulator"
  | "website-inspector"
  | "social-engineering"
  | "case-studies"
  | "exam"
  | "checklist";

export interface RedFlagPoint {
  id: string;
  title: string;
  category: "sender" | "urgency" | "link" | "attachment" | "greeting" | "content";
  description: string;
  highlightCoordinates?: { x: number; y: number };
}

export interface SimulationEmail {
  id: string;
  title: string;
  category: "BEC / Executive" | "IT / Security" | "Financial / Payroll" | "Delivery / Shipping" | "Legitimate Safe" | "Social / Personal";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  senderName: string;
  senderEmail: string;
  replyTo?: string;
  recipientEmail: string;
  date: string;
  subject: string;
  bodyHtml: string;
  attachments?: { name: string; size: string; type: string; dangerous: boolean; reason?: string }[];
  apparentLink: {
    displayText: string;
    actualDestination: string;
    isDeceptive: boolean;
  };
  headers: {
    spf: "PASS" | "FAIL" | "SOFTFAIL" | "NONE";
    dkim: "PASS" | "FAIL" | "NONE";
    dmarc: "PASS" | "FAIL" | "NONE";
    returnPath: string;
    authenticationResults: string;
  };
  isPhishing: boolean;
  redFlags: RedFlagPoint[];
  learningDebrief: {
    verdictTitle: string;
    explanation: string;
    attackVector: string;
    defenseTip: string;
  };
}

export interface WebsiteComparison {
  id: string;
  brand: string;
  scenario: string;
  legitimate: {
    url: string;
    domainAnatomy: {
      protocol: string;
      subdomain: string;
      domainName: string;
      tld: string;
      path: string;
    };
    sslIssuer: string;
    pageTitle: string;
    screenshotDescription: string;
    visualTraits: string[];
  };
  fraudulent: {
    url: string;
    domainAnatomy: {
      protocol: string;
      subdomain: string;
      domainName: string;
      tld: string;
      path: string;
    };
    sslIssuer: string;
    pageTitle: string;
    screenshotDescription: string;
    attackType: string;
    redFlags: string[];
    homoglyphDetails?: string;
  };
}

export interface CaseStudy {
  id: string;
  title: string;
  organization: string;
  year: string;
  financialImpact: string;
  attackType: string;
  summary: string;
  howItHappened: string[];
  vulnerabilitiesExploited: string[];
  outcomeAndDamages: string;
  keyTakeaways: string[];
}

export interface QuizQuestion {
  id: string;
  module: number;
  question: string;
  scenarioContext?: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
  explanation: string;
  proTip: string;
}

export interface CertificateData {
  recipientName: string;
  completionDate: string;
  certificateId: string;
  scorePercentage: number;
  gradeBadge: string;
  modulesCompleted: number;
}

export interface ModuleSection {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  keyPoints: {
    title: string;
    description: string;
    icon: string;
  }[];
  detailedContent: {
    heading: string;
    body: string;
    callout?: {
      type: "warning" | "tip" | "danger" | "info";
      title: string;
      text: string;
    };
    bulletPoints?: string[];
  }[];
  practicalExercises?: {
    instruction: string;
    example: string;
    tip: string;
  }[];
  quiz: QuizQuestion[];
}

export interface AiThreatAnalysisResponse {
  riskScore: number;
  verdict: "HIGH_RISK_PHISHING" | "SUSPICIOUS" | "PROBABLE_LEGITIMATE" | "SAFE_MARKETING";
  summary: string;
  redFlags: {
    title: string;
    category: string;
    severity: "HIGH" | "MEDIUM" | "LOW";
    explanation: string;
  }[];
  socialEngineeringTactics: string[];
  recommendedActions: string[];
  technicalIndicators: string[];
}
