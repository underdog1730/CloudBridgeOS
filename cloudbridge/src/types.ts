export type ViewType = 
  | 'landing' 
  | 'assessment' 
  | 'results' 
  | 'dashboard' 
  | 'migration' 
  | 'workspace' 
  | 'cost' 
  | 'learning' 
  | 'copilot' 
  | 'billing' 
  | 'settings' 
  | 'partner';

export type UserRole = 'free' | 'starter' | 'growth' | 'scale' | 'msp_partner' | 'admin';
export type BusinessRole = 'owner' | 'manager' | 'staff' | 'msp';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  companyName: string;
  industry: string;
  role: BusinessRole;
  subscriptionPlan: UserRole;
  employeeCount: string;
  avatarUrl?: string;
}

export interface AssessmentQuestion {
  id: string;
  category: 'security' | 'cost' | 'compliance' | 'collaboration' | 'backup' | 'mobility';
  questionText: string;
  description: string;
  options: {
    label: string;
    score: number; // 0 to 100
    badgeText?: string;
  }[];
}

export interface CategoryScore {
  category: string;
  label: string;
  score: number;
  maxScore: number;
  status: 'critical' | 'warning' | 'good' | 'excellent';
  description: string;
  recommendation: string;
}

export interface AssessmentResult {
  overallScore: number;
  maturityTier: 'Bronze - Local Legacy' | 'Silver - Emerging Cloud' | 'Gold - Secure Cloud' | 'Platinum - Cloud Native Leader';
  categoryScores: Record<string, number>;
  keyRisks: string[];
  recommendedSteps: {
    id: string;
    title: string;
    category: string;
    impact: 'High' | 'Medium' | 'Low';
    effort: 'Quick Win' | '1-2 Days' | '1 Week';
    description: string;
  }[];
  completedAt?: string;
}

export interface MigrationJob {
  id: string;
  title: string;
  type: 'files' | 'email' | 'backup' | 'pos_inventory';
  source: string;
  destination: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'paused';
  progressPercent: number;
  transferredBytes?: string;
  totalBytes?: string;
  itemsCount: number;
  completedItems: number;
  errorCount: number;
  startTime?: string;
  estimatedCompletion?: string;
  logs: { timestamp: string; level: 'info' | 'warn' | 'error'; message: string }[];
}

export interface WorkspacePolicy {
  id: string;
  name: string;
  category: 'security' | 'access' | 'backup' | 'pci';
  enabled: boolean;
  description: string;
  severity: 'Critical' | 'Important' | 'Standard';
  lastEnforced: string;
}

export interface FinOpsRecommendation {
  id: string;
  title: string;
  description: string;
  potentialSavingsMonthly: number;
  effort: 'Automated 1-Click' | 'Guided' | 'Manual';
  category: 'Unused Resource' | 'Right-sizing' | 'Reserved Instance' | 'Storage Tier';
  applied: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  durationMinutes: number;
  targetRole: 'Owner' | 'Manager' | 'Staff' | 'All';
  modulesCount: number;
  progressPercent: number;
  completed: boolean;
  thumbnailColor: string;
  modules: {
    id: string;
    title: string;
    durationMinutes: number;
    completed: boolean;
    videoUrl?: string;
    summary: string;
    quiz?: {
      question: string;
      options: string[];
      correctIndex: number;
    };
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  isEscalationOffer?: boolean;
  actionButtons?: { label: string; action: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Manager' | 'Staff' | 'MSP Partner';
  status: 'Active' | 'Pending Invite' | 'Inactive';
  lastActive: string;
  location: string;
}

export interface PartnerClient {
  id: string;
  companyName: string;
  contactName: string;
  industry: string;
  plan: string;
  maturityScore: number;
  migrationStatus: string;
  monthlyRevenue: number;
  status: 'Healthy' | 'Needs Attention' | 'Onboarding';
}
