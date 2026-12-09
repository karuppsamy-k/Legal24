/**
 * Isolated fictional sample data and session helpers for Demo Mode.
 * Never reads or mutates production `legal_*` storage keys or real records.
 */

export const DEMO_SESSION_KEY = 'legal_demo_session';

export const DEMO_IDENTITIES = {
  client: {
    uid: 'demo-client-001',
    email: 'demo-client@example.test',
    name: 'Demo Client',
    role: 'client',
    status: 'approved',
    clientId: 'DEMO-CLI-101',
    phone: 'Sample Client (Masked)',
    isDemoUser: true,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  advocate: {
    uid: 'demo-advocate-001',
    email: 'demo-advocate@example.test',
    name: 'Demo Advocate',
    role: 'advocate',
    status: 'approved',
    barCouncilId: 'DEMO/BAR/0001',
    specialization: 'Civil Litigation',
    experience: '8 years',
    practiceCourts: ['High Court', 'District Court'],
    phone: 'Sample Advocate (Masked)',
    isDemoUser: true,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  admin: {
    uid: 'demo-admin-001',
    email: 'demo-admin@example.test',
    name: 'Demo Admin (Read-Only)',
    role: 'admin',
    status: 'approved',
    phone: 'Sample Admin (Masked)',
    isDemoUser: true,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
};

export function isValidDemoIdentity(user) {
  if (!user || typeof user !== 'object') return false;
  const expected = DEMO_IDENTITIES[user.role];
  if (!expected) return false;
  return (
    user.isDemoUser === true &&
    user.uid === expected.uid &&
    user.email === expected.email
  );
}

export function getDemoSessionUser() {
  if (typeof window === 'undefined' || !window.sessionStorage) return null;
  try {
    const raw = window.sessionStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!isValidDemoIdentity(parsed)) {
      window.sessionStorage.removeItem(DEMO_SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function setDemoSessionUser(user) {
  if (typeof window === 'undefined' || !window.sessionStorage) return;
  if (!isValidDemoIdentity(user)) return;
  window.sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(user));
}

export function clearDemoSessionUser() {
  if (typeof window === 'undefined' || !window.sessionStorage) return;
  window.sessionStorage.removeItem(DEMO_SESSION_KEY);
}

export const DEMO_ADMIN_USERS = [
  { id: 1, name: 'Demo Client One', email: 'client.one@example.test', status: 'Active', joined: '01/2026', phone: 'Demo Phone (Masked)' },
  { id: 2, name: 'Demo Client Two', email: 'client.two@example.test', status: 'Active', joined: '02/2026', phone: 'Demo Phone (Masked)' },
  { id: 3, name: 'Demo Client Three', email: 'client.three@example.test', status: 'Inactive', joined: '03/2026', phone: 'Demo Phone (Masked)' },
  { id: 4, name: 'Demo Client Four', email: 'client.four@example.test', status: 'Active', joined: '04/2026', phone: 'Demo Phone (Masked)' },
];

export const DEMO_ADMIN_ADVOCATES = [
  { id: 1, name: 'Advocate Sample One', specialization: 'Criminal Law', cases: 8, status: 'Active', experience: '15 years', rating: '4.8', email: 'adv.one@example.test', phone: 'Demo Phone (Masked)', practiceCourts: ['High Court', 'District Court'], barCouncilId: 'DEMO/BAR/1001' },
  { id: 2, name: 'Advocate Sample Two', specialization: 'Civil Law', cases: 12, status: 'Active', experience: '10 years', rating: '4.9', email: 'adv.two@example.test', phone: 'Demo Phone (Masked)', practiceCourts: ['District Court', 'Family Court'], barCouncilId: 'DEMO/BAR/1002' },
  { id: 3, name: 'Advocate Sample Three', specialization: 'Corporate Law', cases: 5, status: 'Active', experience: '8 years', rating: '4.7', email: 'adv.three@example.test', phone: 'Demo Phone (Masked)', practiceCourts: ['High Court', 'Commercial Tribunal'], barCouncilId: 'DEMO/BAR/1003' },
  { id: 4, name: 'Advocate Sample Four', specialization: 'Family Law', cases: 14, status: 'Active', experience: '12 years', rating: '4.6', email: 'adv.four@example.test', phone: 'Demo Phone (Masked)', practiceCourts: ['Family Court', 'High Court'], barCouncilId: 'DEMO/BAR/1004' },
];

export const DEMO_PENDING_APPROVALS = [
  { id: 1, name: 'Sample Applicant One', type: 'Advocate', date: '19/01/2026', status: 'Pending', experience: '5 years', specialization: 'Criminal Law', barCouncilId: 'DEMO/APP/6523', practiceCourts: 'District Court' },
  { id: 2, name: 'Sample Applicant Two', type: 'Advocate', date: '18/03/2026', status: 'Pending', experience: '8 years', specialization: 'Corporate Law', barCouncilId: 'DEMO/APP/1094', practiceCourts: 'High Court' },
  { id: 3, name: 'Sample Applicant Three', type: 'Advocate', date: '26/04/2026', status: 'Pending', experience: '3 years', specialization: 'Family Law', barCouncilId: 'DEMO/APP/7412', practiceCourts: 'Family Court' },
];

export const DEMO_FEEDBACKS = [
  { id: 1, user: 'Demo Client Lee', message: 'Sample feedback: Access report preview in demo mode', priority: 'High', date: '2026-01-19', status: 'Open' },
  { id: 2, user: 'Demo Client Two', message: 'Sample feedback: Consultation flow preview', priority: 'Low', date: '2026-01-18', status: 'Resolved' },
  { id: 3, user: 'Demo Client Three', message: 'Sample feedback: Document upload UI suggestion', priority: 'Medium', date: '2026-01-17', status: 'In Progress' },
];

export const DEMO_INSTANT_REQUESTS = [
  { id: 'DEMO-INST-101', mobile: 'Demo Phone (Masked)', date: 'Sample Preview', status: 'Pending', handledBy: null },
];

export const DEMO_CHATBOT_ADVOCATES = [
  { id: 1, name: 'Adv. Sample Counsel A', initials: 'SA', specialty: 'Property & Real Estate', experience: 12, rating: 4.9, price: 1500, priceLabel: '₹1,500/hr', available: true, casesWon: 340, languages: ['English', 'Hindi'] },
  { id: 2, name: 'Adv. Sample Counsel B', initials: 'SB', specialty: 'Corporate Law', experience: 15, rating: 4.8, price: 2000, priceLabel: '₹2,000/hr', available: true, casesWon: 520, languages: ['English'] },
  { id: 3, name: 'Adv. Sample Counsel C', initials: 'SC', specialty: 'Family & Divorce', experience: 8, rating: 4.7, price: 1200, priceLabel: '₹1,200/hr', available: false, casesWon: 180, languages: ['English', 'Hindi'] },
];

export const DEMO_SETTINGS_DEFAULTS = {
  platformName: 'Legal (Demo)',
  supportEmail: '',
  systemPhone: '',
  maintenanceMode: false,
  language: 'English',
  timezone: 'IST (UTC+05:30)',
  passwordExpiry: '90 Days',
  enable2fa: false,
  sessionTimeout: 30,
  allowedIps: '*',
  notifyAdvocateSignup: true,
  notifyCaseEscalation: true,
  notifyFeedback: false,
  notifyUrgentHearingSms: true,
  notifySystemFailureSms: true,
  autoApproveAdvocates: false,
  minConsultationFee: 500,
  platformFeePercent: 15,
  maxActiveCasesPerClient: 10,
  paymentGatewayMode: 'Demo Disabled',
  razorpayKey: 'demo_disabled_in_preview',
  twilioSid: 'demo_disabled_in_preview',
  s3BucketName: 'demo-isolated-preview-bucket',
};

export const DEMO_CLIENT_CASES = [
  { id: 'DEMO-C-204', title: 'Sample Property Boundary Review', client: 'Demo Client', type: 'Civil', status: 'In Progress', progress: 65, date: '10 May 2026', description: 'Fictional sample civil litigation record for demo preview.', advocate: 'Adv. Sample Counsel A' },
  { id: 'DEMO-C-215', title: 'Sample Brand Trademark Matter', client: 'Demo Client', type: 'Corporate', status: 'Hearing Scheduled', progress: 40, date: '15 May 2026', description: 'Fictional sample corporate matter for demo preview.', advocate: 'Adv. Sample Counsel B' },
  { id: 'DEMO-C-198', title: 'Sample Employment Contract Check', client: 'Demo Client', type: 'Labor', status: 'Completed', progress: 100, date: '12 May 2026', description: 'Fictional sample completed contract review.', advocate: 'Adv. Sample Counsel A' },
];

export const DEMO_CLIENT_CASE_REQUESTS = [
  { id: 'DEMO-REQ-188', title: 'Sample Lease Deposit Review', advocate: 'Adv. Sample Counsel A', client: 'Demo Client', type: 'Civil', description: 'Fictional pending filing request for demo preview.', date: '19 May 2026', status: 'Pending Approval' },
  { id: 'DEMO-REQ-210', title: 'Sample IP Notice Request', advocate: 'Adv. Sample Counsel B', client: 'Demo Client', type: 'Corporate', description: 'Fictional declined filing request for demo preview.', date: '20 May 2026', status: 'Rejected' },
];

export const DEMO_NOTIFICATIONS_BY_ROLE = {
  admin: [
    { notificationId: 'demo-adm-1', userId: 'admin', title: 'Sample Advocate Application', message: 'Sample applicant pending review (Read-Only Demo).', offsetMinutes: 10, isRead: false, type: 'alert' },
    { notificationId: 'demo-adm-2', userId: 'admin', title: 'Sample Support Report', message: 'Fictional demo support report item.', offsetMinutes: 60, isRead: false, type: 'warning' },
    { notificationId: 'demo-adm-3', userId: 'admin', title: 'Demo Mode Active', message: 'All admin changes and integrations are disabled in this demo.', offsetMinutes: 240, isRead: true, type: 'info' },
  ],
  advocate: [
    { notificationId: 'demo-adv-1', userId: 'advocate', title: 'Sample Hearing Scheduled', message: 'Sample Case #DEMO-204 preview scheduled.', offsetMinutes: 5, isRead: false, type: 'alert' },
    { notificationId: 'demo-adv-2', userId: 'advocate', title: 'Sample Client Update', message: 'Demo Client uploaded a sample preview document.', offsetMinutes: 30, isRead: false, type: 'info' },
  ],
  client: [
    { notificationId: 'demo-cli-1', userId: 'client', title: 'Sample Consultation Preview', message: 'Sample appointment request shown for demo walkthrough.', offsetMinutes: 12, isRead: false, type: 'success' },
    { notificationId: 'demo-cli-2', userId: 'client', title: 'Sample Receipt', message: 'Sample Invoice #DEMO-9024 preview (no real charge).', offsetMinutes: 180, isRead: true, type: 'info' },
  ],
};
