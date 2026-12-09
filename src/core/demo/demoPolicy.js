import { DEMO_CONFIG } from './demoConfig.js';
import { isValidDemoIdentity } from './demoData.js';

export const ACTION_CLASS = {
  SAFE_NAVIGATION: 'safe_navigation',
  READ_ONLY_PREVIEW: 'read_only_preview',
  SIMULATED_ACTION: 'simulated_action',
  RESTRICTED_ACTION: 'restricted_action',
};

export const DEMO_STANDARD_NOTICE =
  "You're exploring a live demo. Navigation and previews are available; real transactions and data changes are disabled.";

export const DEMO_RESTRICTED_DEFAULT =
  'This action is disabled in the demo environment. Contact the site owner to explore the complete version.';

export const DEMO_ACTIONS = {
  INSTANT_CONSULT: 'INSTANT_CONSULT',
  CHATBOT_BOOKING: 'CHATBOT_BOOKING',
  BOOK_CONSULTATION: 'BOOK_CONSULTATION',
  SOCIAL_LINK: 'SOCIAL_LINK',
  SIGNUP: 'SIGNUP',
  PASSWORD_RESET: 'PASSWORD_RESET',
  PROFILE_UPDATE: 'PROFILE_UPDATE',
  PASSWORD_UPDATE: 'PASSWORD_UPDATE',
  CHANGE_AVATAR: 'CHANGE_AVATAR',
  APPROVE_ADVOCATE: 'APPROVE_ADVOCATE',
  REJECT_ADVOCATE: 'REJECT_ADVOCATE',
  ADD_ADVOCATE: 'ADD_ADVOCATE',
  TOGGLE_ADVOCATE_BLOCK: 'TOGGLE_ADVOCATE_BLOCK',
  ADD_USER: 'ADD_USER',
  REMOVE_USER: 'REMOVE_USER',
  RESOLVE_FEEDBACK: 'RESOLVE_FEEDBACK',
  SAVE_SETTINGS: 'SAVE_SETTINGS',
  RESET_SETTINGS: 'RESET_SETTINGS',
  EXPORT_REPORT: 'EXPORT_REPORT',
  ACCEPT_INSTANT_CONSULT: 'ACCEPT_INSTANT_CONSULT',
  COMPLETE_INSTANT_CONSULT: 'COMPLETE_INSTANT_CONSULT',
  CREATE_CASE: 'CREATE_CASE',
  UPDATE_CASE: 'UPDATE_CASE',
  DELETE_CASE: 'DELETE_CASE',
  FILE_CASE_REQUEST: 'FILE_CASE_REQUEST',
  ACCEPT_CASE_REQUEST: 'ACCEPT_CASE_REQUEST',
  REJECT_CASE_REQUEST: 'REJECT_CASE_REQUEST',
  ACCEPT_CONSULTATION: 'ACCEPT_CONSULTATION',
  DECLINE_CONSULTATION: 'DECLINE_CONSULTATION',
  UPDATE_CONSULT_SETTINGS: 'UPDATE_CONSULT_SETTINGS',
  START_VIDEO_CALL: 'START_VIDEO_CALL',
  SEND_MESSAGE: 'SEND_MESSAGE',
  UPLOAD_DOCUMENT: 'UPLOAD_DOCUMENT',
  DOWNLOAD_DOCUMENT: 'DOWNLOAD_DOCUMENT',
  DELETE_DOCUMENT: 'DELETE_DOCUMENT',
  PAY_INVOICE: 'PAY_INVOICE',
  CREATE_INVOICE: 'CREATE_INVOICE',
  MARK_PAYMENT_PAID: 'MARK_PAYMENT_PAID',
  CASE_MILESTONE_ACTION: 'CASE_MILESTONE_ACTION',
};

const ALL_ROLES = ['public', 'client', 'advocate', 'admin'];

export const DEMO_POLICY_CATALOG = {
  [DEMO_ACTIONS.INSTANT_CONSULT]: {
    classification: ACTION_CLASS.SIMULATED_ACTION,
    roles: ALL_ROLES,
    title: 'Simulated Instant Consult',
    message:
      'In the live application, this request broadcasts to available advocates. No real SMS, call, or database record was created in demo mode.',
  },
  [DEMO_ACTIONS.CHATBOT_BOOKING]: {
    classification: ACTION_CLASS.SIMULATED_ACTION,
    roles: ALL_ROLES,
    title: 'Simulated Booking Flow',
    message:
      'Booking selection previewed in demo mode. No real appointment or notification was sent.',
  },
  [DEMO_ACTIONS.BOOK_CONSULTATION]: {
    classification: ACTION_CLASS.SIMULATED_ACTION,
    roles: ['client'],
    title: 'Simulated Consultation Request',
    message:
      'Appointment previewed locally in demo memory. No real consultation booking or payment was created.',
  },
  [DEMO_ACTIONS.SOCIAL_LINK]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ALL_ROLES,
    title: 'Demo Placeholder Link',
    message:
      'External social links are placeholders in the demo environment. Contact the site owner to explore the complete version.',
  },
  [DEMO_ACTIONS.SIGNUP]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ALL_ROLES,
    title: 'Registration Disabled in Demo',
    message:
      'Creating new accounts is disabled in the demo environment. Use the Demo Role selector on the Login page to explore Client, Advocate, or Read-Only Admin views.',
  },
  [DEMO_ACTIONS.PASSWORD_RESET]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ALL_ROLES,
    title: 'Password Recovery Disabled in Demo',
    message:
      'Password reset emails are disabled in the demo environment. Return to Login and select a demo role to explore.',
  },
  [DEMO_ACTIONS.PROFILE_UPDATE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['client', 'advocate', 'admin'],
    title: 'Profile Edits Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.PASSWORD_UPDATE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['client', 'advocate', 'admin'],
    title: 'Password Changes Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.CHANGE_AVATAR]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['client', 'advocate', 'admin'],
    title: 'Avatar Edits Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.APPROVE_ADVOCATE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['admin'],
    title: 'Approvals Disabled in Demo',
    message:
      'Approving advocate accounts is disabled in the demo environment. Contact the site owner to explore the complete version.',
  },
  [DEMO_ACTIONS.REJECT_ADVOCATE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['admin'],
    title: 'Rejections Disabled in Demo',
    message:
      'Rejecting advocate accounts is disabled in the demo environment. Contact the site owner to explore the complete version.',
  },
  [DEMO_ACTIONS.ADD_ADVOCATE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['admin'],
    title: 'Adding Advocates Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.TOGGLE_ADVOCATE_BLOCK]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['admin'],
    title: 'Account Moderation Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.ADD_USER]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['admin'],
    title: 'User Creation Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.REMOVE_USER]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['admin'],
    title: 'User Removal Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.RESOLVE_FEEDBACK]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['admin'],
    title: 'Feedback Updates Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.SAVE_SETTINGS]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['admin'],
    title: 'System Settings Read-Only in Demo',
    message:
      'Saving system settings, API keys, and integration credentials is disabled in the demo environment.',
  },
  [DEMO_ACTIONS.RESET_SETTINGS]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['admin'],
    title: 'System Settings Read-Only in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.EXPORT_REPORT]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['admin'],
    title: 'Report Export Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.ACCEPT_INSTANT_CONSULT]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Call Dispatch Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.COMPLETE_INSTANT_CONSULT]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Status Updates Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.CREATE_CASE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Case Creation Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.UPDATE_CASE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Case Modification Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.DELETE_CASE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Case Deletion Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.FILE_CASE_REQUEST]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['client'],
    title: 'Case Filing Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.ACCEPT_CASE_REQUEST]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Request Approval Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.REJECT_CASE_REQUEST]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Request Rejection Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.ACCEPT_CONSULTATION]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Appointment Mutations Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.DECLINE_CONSULTATION]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Appointment Mutations Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.UPDATE_CONSULT_SETTINGS]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Consultation Settings Read-Only in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.START_VIDEO_CALL]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['client', 'advocate'],
    title: 'Live Video Calls Disabled in Demo',
    message:
      'Live WebRTC video and voice calls are disabled in the demo environment. Contact the site owner to explore the complete version.',
  },
  [DEMO_ACTIONS.SEND_MESSAGE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['client', 'advocate'],
    title: 'Messaging Disabled in Demo',
    message:
      'Sending live client-advocate messages and attachments is disabled in the demo environment.',
  },
  [DEMO_ACTIONS.UPLOAD_DOCUMENT]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['client', 'advocate'],
    title: 'Document Uploads Disabled in Demo',
    message:
      'Uploading files to storage is disabled in the demo environment. Only sample previews are shown.',
  },
  [DEMO_ACTIONS.DOWNLOAD_DOCUMENT]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['client', 'advocate'],
    title: 'Document Downloads Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.DELETE_DOCUMENT]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['client', 'advocate'],
    title: 'Document Deletion Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.PAY_INVOICE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['client'],
    title: 'Payments Disabled in Demo',
    message:
      'Online payments and payment method collection are disabled in the demo environment.',
  },
  [DEMO_ACTIONS.CREATE_INVOICE]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Billing Creation Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.MARK_PAYMENT_PAID]: {
    classification: ACTION_CLASS.RESTRICTED_ACTION,
    roles: ['advocate'],
    title: 'Payment Updates Disabled in Demo',
    message: DEMO_RESTRICTED_DEFAULT,
  },
  [DEMO_ACTIONS.CASE_MILESTONE_ACTION]: {
    classification: ACTION_CLASS.READ_ONLY_PREVIEW,
    roles: ['client'],
    title: 'Sample Document Preview',
    message:
      'This is a read-only sample milestone preview. Actual court filings and downloads are disabled in demo mode.',
  },
};

/**
 * Evaluates whether an action is allowed, simulated, or restricted under the active policy.
 */
export function evaluateDemoAction(
  actionKey,
  { role = 'public', demoConfig = DEMO_CONFIG } = {}
) {
  if (demoConfig.failSafeBlocked) {
    return {
      allowed: false,
      restricted: true,
      simulated: false,
      classification: ACTION_CLASS.RESTRICTED_ACTION,
      title: 'Demo Configuration Error',
      message: demoConfig.reason || 'Demo mode configuration is missing or invalid.',
    };
  }

  if (!demoConfig.enabled) {
    return {
      allowed: true,
      restricted: false,
      simulated: false,
      classification: ACTION_CLASS.SAFE_NAVIGATION,
      title: '',
      message: '',
    };
  }

  const policy = DEMO_POLICY_CATALOG[actionKey];
  if (!policy) {
    // Deny by default for unclassified actions in demo mode
    return {
      allowed: false,
      restricted: true,
      simulated: false,
      classification: ACTION_CLASS.RESTRICTED_ACTION,
      title: 'Demo Mode Restriction',
      message: DEMO_RESTRICTED_DEFAULT,
    };
  }

  if (policy.roles && !policy.roles.includes(role)) {
    return {
      allowed: false,
      restricted: true,
      simulated: false,
      classification: ACTION_CLASS.RESTRICTED_ACTION,
      title: 'Role Restriction in Demo',
      message: 'Your current demo role is not permitted to perform this action.',
    };
  }

  if (policy.classification === ACTION_CLASS.RESTRICTED_ACTION) {
    return {
      allowed: false,
      restricted: true,
      simulated: false,
      classification: policy.classification,
      title: policy.title,
      message: policy.message,
    };
  }

  if (policy.classification === ACTION_CLASS.SIMULATED_ACTION) {
    return {
      allowed: true,
      restricted: false,
      simulated: true,
      classification: policy.classification,
      title: policy.title,
      message: policy.message,
    };
  }

  return {
    allowed: true,
    restricted: false,
    simulated: false,
    classification: policy.classification,
    title: policy.title,
    message: policy.message,
  };
}

/**
 * Enforces role-based route authorization.
 * In demo mode, only isolated demo identities are permitted on protected routes.
 */
export function canAccessProtectedRoute(
  requiredRole,
  user,
  { demoConfig = DEMO_CONFIG } = {}
) {
  if (demoConfig.failSafeBlocked || !user) return false;
  if (demoConfig.enabled && !isValidDemoIdentity(user)) return false;
  return user.role === requiredRole;
}
