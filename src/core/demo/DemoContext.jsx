import { useEffect, useState, useCallback } from 'react';
import { DEMO_CONFIG } from './demoConfig';
import { evaluateDemoAction } from './demoPolicy';
import { DemoContext } from './demoContextValue';
import {
  DemoBanner,
  DemoNoticeModal,
  DemoConfigErrorScreen,
} from '../../shared/components/organisms/DemoChrome';

export const DemoProvider = ({ children }) => {
  const [demoNotice, setDemoNotice] = useState(null);
  const isDemoMode = DEMO_CONFIG.enabled && !DEMO_CONFIG.failSafeBlocked;
  const isFailSafeBlocked = DEMO_CONFIG.failSafeBlocked;

  useEffect(() => {
    const root = document.documentElement;
    if (isDemoMode) {
      root.setAttribute('data-demo-mode', 'true');
    } else {
      root.removeAttribute('data-demo-mode');
    }
    return () => {
      root.removeAttribute('data-demo-mode');
    };
  }, [isDemoMode]);

  const showDemoNotice = useCallback(({ title, message, variant = 'restricted' }) => {
    setDemoNotice({ title, message, variant });
  }, []);

  const dismissDemoNotice = useCallback(() => {
    setDemoNotice(null);
  }, []);

  const guardDemoAction = useCallback(
    (
      actionKey,
      { role = 'public', customTitle, customMessage, onAllowed, onSimulate, onRestricted } = {}
    ) => {
      const decision = evaluateDemoAction(actionKey, {
        role,
        demoConfig: DEMO_CONFIG,
      });

      if (!isDemoMode && !isFailSafeBlocked) {
        onAllowed?.();
        return decision;
      }

      if (decision.restricted) {
        showDemoNotice({
          variant: 'restricted',
          title: customTitle || decision.title,
          message: customMessage || decision.message,
        });
        onRestricted?.(decision);
        return decision;
      }

      if (decision.simulated) {
        onSimulate?.(decision);
        showDemoNotice({
          variant: 'simulated',
          title: customTitle || decision.title,
          message: customMessage || decision.message,
        });
        return decision;
      }

      onAllowed?.();
      return decision;
    },
    [isDemoMode, isFailSafeBlocked, showDemoNotice]
  );

  if (isFailSafeBlocked) {
    return <DemoConfigErrorScreen reason={DEMO_CONFIG.reason} />;
  }

  return (
    <DemoContext.Provider
      value={{
        demoConfig: DEMO_CONFIG,
        isDemoMode,
        isFailSafeBlocked,
        demoNotice,
        showDemoNotice,
        dismissDemoNotice,
        guardDemoAction,
      }}
    >
      {isDemoMode && <DemoBanner />}
      {children}
      {isDemoMode && <DemoNoticeModal notice={demoNotice} onClose={dismissDemoNotice} />}
    </DemoContext.Provider>
  );
};
