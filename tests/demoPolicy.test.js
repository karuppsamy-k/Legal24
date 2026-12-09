import test from 'node:test';
import assert from 'node:assert/strict';

import { resolveDemoConfig } from '../src/core/demo/demoConfig.js';
import {
  ACTION_CLASS,
  DEMO_ACTIONS,
  evaluateDemoAction,
  canAccessProtectedRoute,
} from '../src/core/demo/demoPolicy.js';
import { DEMO_IDENTITIES, isValidDemoIdentity } from '../src/core/demo/demoData.js';

test('resolveDemoConfig defaults to production behavior when unset', () => {
  const cfg = resolveDemoConfig({});
  assert.equal(cfg.enabled, false);
  assert.equal(cfg.failSafeBlocked, false);
  assert.equal(cfg.status, 'production');
});

test('resolveDemoConfig enables demo mode when VITE_DEMO_MODE=true in demo env', () => {
  const cfg = resolveDemoConfig({ VITE_DEMO_MODE: 'true', VITE_APP_ENV: 'demo' });
  assert.equal(cfg.enabled, true);
  assert.equal(cfg.failSafeBlocked, false);
  assert.equal(cfg.status, 'demo');
});

test('resolveDemoConfig supports DEMO_MODE fallback flag', () => {
  const cfg = resolveDemoConfig({ DEMO_MODE: 'true' });
  assert.equal(cfg.enabled, true);
  assert.equal(cfg.failSafeBlocked, false);
  assert.equal(cfg.status, 'demo');
});

test('resolveDemoConfig fails closed on inconsistent production + demo flags', () => {
  const cfg = resolveDemoConfig({ VITE_DEMO_MODE: 'true', VITE_APP_ENV: 'production' });
  assert.equal(cfg.enabled, false);
  assert.equal(cfg.failSafeBlocked, true);
  assert.equal(cfg.status, 'invalid');
});

test('resolveDemoConfig fails closed when VITE_DEMO_REQUIRED=true and flag is missing', () => {
  const cfg = resolveDemoConfig({ VITE_DEMO_REQUIRED: 'true' });
  assert.equal(cfg.enabled, false);
  assert.equal(cfg.failSafeBlocked, true);
  assert.equal(cfg.status, 'invalid');
});

test('resolveDemoConfig fails closed on invalid non-boolean flag values', () => {
  const cfg = resolveDemoConfig({ VITE_DEMO_MODE: 'enabled' });
  assert.equal(cfg.enabled, false);
  assert.equal(cfg.failSafeBlocked, true);
  assert.equal(cfg.status, 'invalid');
});

test('evaluateDemoAction allows normal actions in production mode', () => {
  const prodConfig = resolveDemoConfig({});
  const result = evaluateDemoAction(DEMO_ACTIONS.SAVE_SETTINGS, {
    role: 'admin',
    demoConfig: prodConfig,
  });
  assert.equal(result.allowed, true);
  assert.equal(result.restricted, false);
});

test('evaluateDemoAction restricts sensitive mutations in demo mode', () => {
  const demoConfig = resolveDemoConfig({ VITE_DEMO_MODE: 'true', VITE_APP_ENV: 'demo' });
  const restrictedKeys = [
    DEMO_ACTIONS.SIGNUP,
    DEMO_ACTIONS.PASSWORD_RESET,
    DEMO_ACTIONS.APPROVE_ADVOCATE,
    DEMO_ACTIONS.REJECT_ADVOCATE,
    DEMO_ACTIONS.ADD_USER,
    DEMO_ACTIONS.REMOVE_USER,
    DEMO_ACTIONS.SAVE_SETTINGS,
    DEMO_ACTIONS.EXPORT_REPORT,
    DEMO_ACTIONS.CREATE_CASE,
    DEMO_ACTIONS.DELETE_CASE,
    DEMO_ACTIONS.PAY_INVOICE,
    DEMO_ACTIONS.UPLOAD_DOCUMENT,
    DEMO_ACTIONS.START_VIDEO_CALL,
    DEMO_ACTIONS.SEND_MESSAGE,
    DEMO_ACTIONS.PROFILE_UPDATE,
  ];

  for (const key of restrictedKeys) {
    const decision = evaluateDemoAction(key, { role: 'admin', demoConfig });
    assert.equal(decision.allowed, false, `Expected ${key} to be blocked in demo mode`);
    assert.equal(decision.restricted, true, `Expected ${key} to be marked restricted`);
    assert.equal(decision.classification, ACTION_CLASS.RESTRICTED_ACTION);
  }
});

test('evaluateDemoAction denies unknown actions by default in demo mode', () => {
  const demoConfig = resolveDemoConfig({ VITE_DEMO_MODE: 'true', VITE_APP_ENV: 'demo' });
  const decision = evaluateDemoAction('UNREGISTERED_DANGEROUS_ACTION', {
    role: 'admin',
    demoConfig,
  });
  assert.equal(decision.allowed, false);
  assert.equal(decision.restricted, true);
});

test('evaluateDemoAction permits simulated actions safely', () => {
  const demoConfig = resolveDemoConfig({ VITE_DEMO_MODE: 'true', VITE_APP_ENV: 'demo' });
  const consultSim = evaluateDemoAction(DEMO_ACTIONS.INSTANT_CONSULT, {
    role: 'public',
    demoConfig,
  });
  assert.equal(consultSim.allowed, true);
  assert.equal(consultSim.simulated, true);
  assert.equal(consultSim.classification, ACTION_CLASS.SIMULATED_ACTION);

  const bookingSim = evaluateDemoAction(DEMO_ACTIONS.BOOK_CONSULTATION, {
    role: 'client',
    demoConfig,
  });
  assert.equal(bookingSim.allowed, true);
  assert.equal(bookingSim.simulated, true);
});

test('evaluateDemoAction enforces role authorization on simulated actions', () => {
  const demoConfig = resolveDemoConfig({ VITE_DEMO_MODE: 'true', VITE_APP_ENV: 'demo' });
  const decision = evaluateDemoAction(DEMO_ACTIONS.BOOK_CONSULTATION, {
    role: 'admin',
    demoConfig,
  });
  assert.equal(decision.allowed, false);
  assert.equal(decision.restricted, true);
});

test('canAccessProtectedRoute isolates demo roles and blocks forged non-demo users', () => {
  const demoConfig = resolveDemoConfig({ VITE_DEMO_MODE: 'true', VITE_APP_ENV: 'demo' });
  const forgedAdmin = {
    uid: 'mock-uid-admin',
    email: 'admin@legal.com',
    role: 'admin',
  };

  assert.equal(isValidDemoIdentity(forgedAdmin), false);
  assert.equal(canAccessProtectedRoute('admin', forgedAdmin, { demoConfig }), false);
  assert.equal(canAccessProtectedRoute('admin', DEMO_IDENTITIES.admin, { demoConfig }), true);
  assert.equal(canAccessProtectedRoute('admin', DEMO_IDENTITIES.client, { demoConfig }), false);
  assert.equal(canAccessProtectedRoute('client', DEMO_IDENTITIES.client, { demoConfig }), true);
  assert.equal(canAccessProtectedRoute('advocate', DEMO_IDENTITIES.advocate, { demoConfig }), true);
});

test('canAccessProtectedRoute blocks all routes when demo config is failSafeBlocked', () => {
  const badConfig = resolveDemoConfig({ VITE_DEMO_MODE: 'true', VITE_APP_ENV: 'production' });
  assert.equal(badConfig.failSafeBlocked, true);
  assert.equal(canAccessProtectedRoute('admin', DEMO_IDENTITIES.admin, { demoConfig: badConfig }), false);
  assert.equal(canAccessProtectedRoute('client', DEMO_IDENTITIES.client, { demoConfig: badConfig }), false);
});
