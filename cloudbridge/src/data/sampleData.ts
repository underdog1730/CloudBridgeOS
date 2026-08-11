import { 
  UserProfile, 
  AssessmentQuestion, 
  AssessmentResult, 
  MigrationJob, 
  WorkspacePolicy, 
  FinOpsRecommendation, 
  Course, 
  TeamMember, 
  PartnerClient 
} from '../types';

export const defaultUser: UserProfile = {
  id: 'usr_valley_01',
  name: 'Marcus Vance',
  email: 'marcus@valleyfreshmarket.com',
  companyName: 'Valley Fresh Market',
  industry: 'Food Retail & Independent Grocery',
  role: 'owner',
  subscriptionPlan: 'growth',
  employeeCount: '24 employees (2 locations)',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
};

export const sampleAssessmentQuestions: AssessmentQuestion[] = [
  {
    id: 'q1',
    category: 'security',
    questionText: 'How does your business store customer records, sales receipts, and payroll data?',
    description: 'Protecting your data from hard drive crashes and ransomware attacks.',
    options: [
      { label: 'Paper files or USB drives stored on local office computers', score: 15, badgeText: 'High Risk' },
      { label: 'On-site server / NAS drive in the back office', score: 45, badgeText: 'Vulnerable' },
      { label: 'Basic cloud storage (Dropbox/Google Drive) with shared passwords', score: 70, badgeText: 'Moderate' },
      { label: 'Centralized cloud directory with Multi-Factor Authentication (MFA) enabled for all staff', score: 100, badgeText: 'Best Practice' }
    ]
  },
  {
    id: 'q2',
    category: 'cost',
    questionText: 'How do you monitor monthly IT and software expenses across your stores?',
    description: 'Ensuring you are not paying double for unused cloud subscriptions or legacy hardware servers.',
    options: [
      { label: 'We pay paper invoices randomly when IT contractors bill us', score: 20, badgeText: 'Unpredictable' },
      { label: 'Fixed monthly fee to local IT guy, but no itemized cloud breakdown', score: 50, badgeText: 'Opaque' },
      { label: 'We check credit card statements manually once a quarter', score: 75, badgeText: 'Basic Track' },
      { label: 'Automated cost tracking with monthly budget alerts and auto-scaling rules', score: 100, badgeText: 'Optimized' }
    ]
  },
  {
    id: 'q3',
    category: 'compliance',
    questionText: 'If your POS or inventory terminal is audited for PCI-DSS payment compliance, what happens?',
    description: 'Ensuring credit card transactions in store satisfy credit card network security rules.',
    options: [
      { label: 'What is PCI compliance? Our card reader is plugged into the Wi-Fi router', score: 10, badgeText: 'Non-Compliant' },
      { label: 'Our POS vendor handled it once 3 years ago, but we haven\'t verified since', score: 40, badgeText: 'Outdated' },
      { label: 'We complete annual self-assessment questionnaires manually', score: 75, badgeText: 'Compliant' },
      { label: 'Automated 1-click cloud compliance shield with continuous network monitoring', score: 100, badgeText: 'Shielded' }
    ]
  },
  {
    id: 'q4',
    category: 'collaboration',
    questionText: 'How do store managers, shift supervisors, and suppliers share inventory spreadsheets and shift schedules?',
    description: 'Ensuring teams can collaborate seamlessly without lost files or outdated versions.',
    options: [
      { label: 'Emailed attachments or printed paper pinned to the breakroom wall', score: 25, badgeText: 'Siloed' },
      { label: 'SMS text groups and personal Gmail accounts', score: 45, badgeText: 'Unmanaged' },
      { label: 'Shared cloud folders, but permissions are open to everyone', score: 70, badgeText: 'Functional' },
      { label: 'Secure cloud workspace with role-based access for managers and shift leads', score: 100, badgeText: 'Seamless' }
    ]
  },
  {
    id: 'q5',
    category: 'backup',
    questionText: 'If a water leak or power surge damages your back-office computer tonight, how quickly can you recover store data?',
    description: 'Business continuity and automated immutable backups.',
    options: [
      { label: 'We would lose weeks or months of inventory records and financial history', score: 10, badgeText: 'Catastrophic' },
      { label: 'We plug in an external hard drive once a week when we remember', score: 35, badgeText: 'Manual' },
      { label: 'Nightly cloud backup, but we have never tested restoring a file', score: 70, badgeText: 'Untested' },
      { label: 'Automated continuous cloud snapshots with 1-click disaster recovery (<15 mins)', score: 100, badgeText: 'Bulletproof' }
    ]
  },
  {
    id: 'q6',
    category: 'mobility',
    questionText: 'Can you as the owner securely check store sales, inventory alerts, and supplier orders from your smartphone while away?',
    description: 'Enabling remote store management and real-time operational mobility.',
    options: [
      { label: 'No, I have to be physically in the store office sitting at the main desktop', score: 20, badgeText: 'Tethered' },
      { label: 'Only if a store manager photos the screen and texts it to me', score: 40, badgeText: 'Workaround' },
      { label: 'I can remote-desktop into the store computer, but it is laggy and disconnects', score: 65, badgeText: 'Partial' },
      { label: 'Fully mobile-optimized cloud portal with real-time push alerts and live reports', score: 100, badgeText: 'Anywhere Access' }
    ]
  }
];

export const sampleAssessmentResult: AssessmentResult = {
  overallScore: 62,
  maturityTier: 'Silver - Emerging Cloud',
  categoryScores: {
    security: 55,
    cost: 65,
    compliance: 40,
    collaboration: 75,
    backup: 60,
    mobility: 75
  },
  keyRisks: [
    'PCI-DSS compliance gap on local payment POS Wi-Fi network',
    'Back-office NAS drive lacks immutable off-site cloud backup',
    'Shared manager passwords without Multi-Factor Authentication (MFA)',
    'Paying for 3 redundant file storage services ($180/mo wasted)'
  ],
  recommendedSteps: [
    {
      id: 'step_1',
      title: 'Enable CloudBridge PCI-DSS Light Shield',
      category: 'Compliance',
      impact: 'High',
      effort: 'Quick Win',
      description: 'Isolate POS Wi-Fi traffic and activate automated PCI audit reporting in 1-click.'
    },
    {
      id: 'step_2',
      title: 'Migrate Local NAS Files to Pre-Secured Cloud Vault',
      category: 'Security & Backup',
      impact: 'High',
      effort: '1-2 Days',
      description: 'Transfer 240 GB of food safety records and accounting files to encrypted cloud storage with continuous backup.'
    },
    {
      id: 'step_3',
      title: 'Turn On Mandatory MFA for All Store Managers',
      category: 'Security',
      impact: 'High',
      effort: 'Quick Win',
      description: 'Require SMS or authenticator codes when accessing shift schedules and payroll.'
    },
    {
      id: 'step_4',
      title: 'Consolidate SaaS Cloud Storage Subscriptions',
      category: 'Cost',
      impact: 'Medium',
      effort: 'Quick Win',
      description: 'Cancel redundant Dropbox and legacy backup tools to save $2,160/year immediately.'
    }
  ],
  completedAt: '2026-08-10'
};

export const sampleMigrationJobs: MigrationJob[] = [
  {
    id: 'mig_01',
    title: 'Back-Office NAS Files to CloudBridge Secured Storage',
    type: 'files',
    source: 'Valley Fresh Office NAS (192.168.1.100)',
    destination: 'CloudBridge Vault (US-East Region)',
    status: 'in_progress',
    progressPercent: 74,
    transferredBytes: '178 GB',
    totalBytes: '240 GB',
    itemsCount: 14200,
    completedItems: 10508,
    errorCount: 0,
    startTime: 'Today, 08:30 AM',
    estimatedCompletion: '~18 mins remaining',
    logs: [
      { timestamp: '08:30:12', level: 'info', message: 'Connected to Valley Fresh Office NAS drive via secure agent.' },
      { timestamp: '08:32:45', level: 'info', message: 'Validated 14,200 store document files, inventory PDFs, and financial sheets.' },
      { timestamp: '08:45:00', level: 'info', message: 'Enforcing AES-256 encryption at rest during upload.' },
      { timestamp: '09:12:30', level: 'info', message: 'Transferred 178 GB of 240 GB. Bandwidth optimal (45 Mbps).' }
    ]
  },
  {
    id: 'mig_02',
    title: 'Legacy Store Email to Microsoft 365 Cloud Business',
    type: 'email',
    source: 'Local IMAP (mail.valleyfresh.local)',
    destination: 'Microsoft 365 Business Premium',
    status: 'completed',
    progressPercent: 100,
    transferredBytes: '42 GB',
    totalBytes: '42 GB',
    itemsCount: 28400,
    completedItems: 28400,
    errorCount: 0,
    startTime: 'Yesterday, 10:00 PM',
    estimatedCompletion: 'Completed',
    logs: [
      { timestamp: '22:00:00', level: 'info', message: 'Initiated background mailbox sync for 24 store employees.' },
      { timestamp: '23:15:00', level: 'info', message: 'MX records switched to CloudBridge Security Gateway.' },
      { timestamp: '01:05:00', level: 'info', message: 'All mailboxes synced successfully with zero downtime.' }
    ]
  },
  {
    id: 'mig_03',
    title: 'Clover & Toast POS Daily Sales Backup Sync',
    type: 'pos_inventory',
    source: 'Clover POS (Terminal #1 & #2)',
    destination: 'CloudBridge Inventory Analytics Engine',
    status: 'completed',
    progressPercent: 100,
    transferredBytes: '8.4 GB',
    totalBytes: '8.4 GB',
    itemsCount: 89000,
    completedItems: 89000,
    errorCount: 0,
    startTime: '3 days ago',
    estimatedCompletion: 'Live Realtime Sync Active',
    logs: [
      { timestamp: '14:20:00', level: 'info', message: 'Connected Clover POS API v2 integration successfully.' },
      { timestamp: '14:22:10', level: 'info', message: 'Historical sales data & itemized inventory synced.' }
    ]
  },
  {
    id: 'mig_04',
    title: 'Automated Immutable Nightly Cloud Backup Engine',
    type: 'backup',
    source: 'Store Manager Workstation & Accounting PC',
    destination: 'CloudBridge Immutable WORM Storage',
    status: 'completed',
    progressPercent: 100,
    transferredBytes: '95 GB',
    totalBytes: '95 GB',
    itemsCount: 3200,
    completedItems: 3200,
    errorCount: 0,
    startTime: 'Nightly at 02:00 AM',
    estimatedCompletion: 'Active Schedule',
    logs: [
      { timestamp: '02:00:01', level: 'info', message: 'Automated snapshot trigger activated.' },
      { timestamp: '02:08:45', level: 'info', message: 'Snapshot validated and locked against ransomware modification.' }
    ]
  }
];

export const sampleWorkspacePolicies: WorkspacePolicy[] = [
  {
    id: 'pol_mfa',
    name: 'Mandatory Multi-Factor Authentication (MFA)',
    category: 'security',
    enabled: true,
    description: 'Requires an authenticator app or SMS code for all employee logins across all devices.',
    severity: 'Critical',
    lastEnforced: '10 mins ago'
  },
  {
    id: 'pol_pci',
    name: 'PCI-DSS Light Payment Terminal Network Shield',
    category: 'pci',
    enabled: true,
    description: 'Isolates credit card POS readers from general store guest Wi-Fi and office devices.',
    severity: 'Critical',
    lastEnforced: 'Today, 06:00 AM'
  },
  {
    id: 'pol_backup',
    name: 'Immutable Ransomware-Proof Backups (WORM)',
    category: 'backup',
    enabled: true,
    description: 'Locks cloud backups so they cannot be edited or deleted by unauthorized scripts or malware.',
    severity: 'Critical',
    lastEnforced: 'Today, 02:00 AM'
  },
  {
    id: 'pol_role',
    name: 'Food Retail Role-Based File Permissions',
    category: 'access',
    enabled: true,
    description: 'Shift staff see schedules & recipe guides; only Store Owners see full profit & payroll sheets.',
    severity: 'Important',
    lastEnforced: '1 hour ago'
  },
  {
    id: 'pol_geo',
    name: 'Geo-Fenced Store Login Shield',
    category: 'security',
    enabled: false,
    description: 'Blocks logins from IP addresses outside the United States automatically.',
    severity: 'Important',
    lastEnforced: 'Disabled'
  }
];

export const sampleFinOpsRecommendations: FinOpsRecommendation[] = [
  {
    id: 'fin_01',
    title: 'Consolidate Redundant Dropbox Accounts',
    description: 'Your store is currently paying for 4 individual Dropbox Pro licenses ($120/mo total) while using CloudBridge Vault.',
    potentialSavingsMonthly: 120,
    effort: 'Automated 1-Click',
    category: 'Unused Resource',
    applied: false
  },
  {
    id: 'fin_02',
    title: 'Auto-Shutdown Back-Office Virtual Machine Overnight',
    description: 'Your accounting server instance runs 24/7. Scheduling automatic shutdown from 10 PM to 6 AM will cut compute costs by 33%.',
    potentialSavingsMonthly: 65,
    effort: 'Automated 1-Click',
    category: 'Right-sizing',
    applied: false
  },
  {
    id: 'fin_03',
    title: 'Switch Cold Backup Storage to Archival Tier',
    description: 'Historical POS receipts older than 90 days can be moved to CloudBridge Glacier storage.',
    potentialSavingsMonthly: 45,
    effort: 'Automated 1-Click',
    category: 'Storage Tier',
    applied: true
  }
];

export const sampleCourses: Course[] = [
  {
    id: 'course_food_retail',
    title: 'Food Retail Cloud Essentials',
    description: 'A 20-minute practical guide for grocery & restaurant owners on safeguarding POS data, managing inventory in the cloud, and food safety recordkeeping.',
    category: 'Industry Starter Pack',
    durationMinutes: 20,
    targetRole: 'Owner',
    modulesCount: 4,
    progressPercent: 75,
    completed: false,
    thumbnailColor: 'bg-emerald-600',
    modules: [
      {
        id: 'mod_1',
        title: 'Module 1: Why Food Retail Needs Cloud Security',
        durationMinutes: 5,
        completed: true,
        summary: 'Learn how power outages, hard drive crashes, or ransomware can stop POS checkouts and ruin perishable inventory tracking.',
        quiz: {
          question: 'What is the primary risk of relying solely on an in-store desktop for inventory records?',
          options: [
            'No risk at all',
            'If the desktop fails or surges, inventory counts and supplier orders are lost instantly',
            'Desktops use too much electricity',
            'It makes credit cards charge higher fees'
          ],
          correctIndex: 1
        }
      },
      {
        id: 'mod_2',
        title: 'Module 2: Securing Clover, Toast & Square POS Networks',
        durationMinutes: 5,
        completed: true,
        summary: 'Step-by-step instructions for separating credit card terminals from guest Wi-Fi to maintain PCI compliance.',
        quiz: {
          question: 'Why should guest store Wi-Fi be separated from POS card terminals?',
          options: [
            'To make guest Wi-Fi faster',
            'To prevent customer smartphones from accessing payment card network data',
            'Because credit card companies require blue Wi-Fi routers',
            'It saves money on internet bills'
          ],
          correctIndex: 1
        }
      },
      {
        id: 'mod_3',
        title: 'Module 3: Cloud Food Temperature & HACCP Logging',
        durationMinutes: 5,
        completed: true,
        summary: 'Digitize temperature logs on smartphones so health department inspectors receive instant digital compliance certificates.',
        quiz: {
          question: 'How do digital cloud logs help during a health department inspection?',
          options: [
            'They replace health inspectors',
            'They provide tamper-evident, timestamped records accessible from any smartphone',
            'They automatically discount produce prices',
            'They send emails to customers'
          ],
          correctIndex: 1
        }
      },
      {
        id: 'mod_4',
        title: 'Module 4: Managing Shift Manager Cloud Permissions',
        durationMinutes: 5,
        completed: false,
        summary: 'Set up simple role-based access so shift leads can post weekly schedules without viewing confidential store profit data.'
      }
    ]
  },
  {
    id: 'course_cyber_hygiene',
    title: 'Staff Cyber Security Hygiene for Non-Technical Teams',
    description: 'Quick 10-minute training for cashier staff and supervisors to prevent phishing scams, fake vendor invoice emails, and password leaks.',
    category: 'Security',
    durationMinutes: 10,
    targetRole: 'Staff',
    modulesCount: 3,
    progressPercent: 33,
    completed: false,
    thumbnailColor: 'bg-indigo-600',
    modules: [
      {
        id: 'c2_m1',
        title: 'Spotting Fake Supplier & Wire Transfer Emails',
        durationMinutes: 3,
        completed: true,
        summary: 'How to verify vendor account numbers before paying supplier invoices.'
      },
      {
        id: 'c2_m2',
        title: 'Creating Memorable Passphrases vs Weak Passwords',
        durationMinutes: 4,
        completed: false,
        summary: 'Why "StoreName2026!" is weak and how to use multi-factor authentication.'
      },
      {
        id: 'c2_m3',
        title: 'Safe QR Code & Tablet Usage at Store Checkout',
        durationMinutes: 3,
        completed: false,
        summary: 'Best practices for checkout register tablets.'
      }
    ]
  }
];

export const sampleTeamMembers: TeamMember[] = [
  {
    id: 'tm_1',
    name: 'Marcus Vance',
    email: 'marcus@valleyfreshmarket.com',
    role: 'Owner',
    status: 'Active',
    lastActive: 'Just now',
    location: 'Main Store - Store #1'
  },
  {
    id: 'tm_2',
    name: 'Elena Rostova',
    email: 'elena@valleyfreshmarket.com',
    role: 'Manager',
    status: 'Active',
    lastActive: '2 hours ago',
    location: 'Westside Store - Store #2'
  },
  {
    id: 'tm_3',
    name: 'David Chen',
    email: 'david@valleyfreshmarket.com',
    role: 'Staff',
    status: 'Active',
    lastActive: 'Yesterday',
    location: 'Main Store - Store #1'
  },
  {
    id: 'tm_4',
    name: 'Apex Managed Services',
    email: 'support@apexcloudmsp.com',
    role: 'MSP Partner',
    status: 'Active',
    lastActive: '1 day ago',
    location: 'White-Label Managed Partner'
  }
];

export const samplePartnerClients: PartnerClient[] = [
  {
    id: 'client_1',
    companyName: 'Valley Fresh Market',
    contactName: 'Marcus Vance',
    industry: 'Food Retail',
    plan: 'Growth ($149/mo)',
    maturityScore: 62,
    migrationStatus: '74% Files Transferred',
    monthlyRevenue: 149,
    status: 'Healthy'
  },
  {
    id: 'client_2',
    companyName: 'Bistro Americana & Grill',
    contactName: 'Sarah Jenkins',
    industry: 'Restaurant',
    plan: 'Scale ($399/mo)',
    maturityScore: 88,
    migrationStatus: 'Migration Completed',
    monthlyRevenue: 399,
    status: 'Healthy'
  },
  {
    id: 'client_3',
    companyName: 'Precision Plumbing & HVAC',
    contactName: 'Tom Bradley',
    industry: 'Construction / Trades',
    plan: 'Starter ($49/mo)',
    maturityScore: 42,
    migrationStatus: 'Assessment Completed',
    monthlyRevenue: 49,
    status: 'Needs Attention'
  },
  {
    id: 'client_4',
    companyName: 'Midwest Dental Associates',
    contactName: 'Dr. Rebecca Miller',
    industry: 'Healthcare',
    plan: 'Scale ($399/mo)',
    maturityScore: 94,
    migrationStatus: 'HIPAA Cloud Active',
    monthlyRevenue: 399,
    status: 'Healthy'
  }
];
