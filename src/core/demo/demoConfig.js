/**
 * Central demo-mode environment and fail-safe configuration resolver.
 * Keeps production behavior unchanged unless demo mode is explicitly configured.
 */

function normalizeString(value) {
  if (value === undefined || value === null) return '';
  return String(value).trim().toLowerCase();
}

/**
 * Resolves demo mode status from environment configuration.
 * Fails closed (`failSafeBlocked: true`) when configuration is malformed or inconsistent.
 */
export function resolveDemoConfig(env = {}) {
  const rawDemoMode = normalizeString(env.VITE_DEMO_MODE ?? env.DEMO_MODE);
  const rawAppEnv = normalizeString(env.VITE_APP_ENV ?? env.APP_ENV);
  const rawDemoRequired = normalizeString(env.VITE_DEMO_REQUIRED ?? env.DEMO_REQUIRED);

  if (rawDemoMode && rawDemoMode !== 'true' && rawDemoMode !== 'false') {
    return {
      enabled: false,
      status: 'invalid',
      failSafeBlocked: true,
      appEnv: rawAppEnv || 'unknown',
      reason: 'Invalid demo mode flag configuration. Expected "true" or "false".',
    };
  }

  if (rawDemoRequired && rawDemoRequired !== 'true' && rawDemoRequired !== 'false') {
    return {
      enabled: false,
      status: 'invalid',
      failSafeBlocked: true,
      appEnv: rawAppEnv || 'unknown',
      reason: 'Invalid demo requirement flag configuration. Expected "true" or "false".',
    };
  }

  if (rawDemoMode === 'true' && rawAppEnv === 'production') {
    return {
      enabled: false,
      status: 'invalid',
      failSafeBlocked: true,
      appEnv: 'production',
      reason: 'Inconsistent configuration: demo mode cannot be enabled when app environment is "production".',
    };
  }

  if (rawDemoRequired === 'true' && rawDemoMode !== 'true') {
    return {
      enabled: false,
      status: 'invalid',
      failSafeBlocked: true,
      appEnv: rawAppEnv || 'demo',
      reason: 'Demo deployment configuration is missing VITE_DEMO_MODE=true.',
    };
  }

  if (rawDemoMode === 'true') {
    return {
      enabled: true,
      status: 'demo',
      failSafeBlocked: false,
      appEnv: rawAppEnv || 'demo',
      reason: '',
    };
  }

  return {
    enabled: false,
    status: 'production',
    failSafeBlocked: false,
    appEnv: rawAppEnv || 'production',
    reason: '',
  };
}

const runtimeEnv =
  typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const DEMO_CONFIG = resolveDemoConfig(runtimeEnv);

export function isDemoModeEnabled() {
  return DEMO_CONFIG.enabled && !DEMO_CONFIG.failSafeBlocked;
}
