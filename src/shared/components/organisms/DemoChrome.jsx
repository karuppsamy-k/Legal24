import { useEffect, useRef, useState } from 'react';
import { ShieldAlert, Sparkles, X, Eye, AlertTriangle } from 'lucide-react';
import { DEMO_STANDARD_NOTICE } from '../../../core/demo/demoPolicy';
import './demoChrome.css';

export function DemoBanner() {
  const [minimized, setMinimized] = useState(false);
  const bannerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (minimized) {
      root.style.setProperty('--demo-banner-height', '0px');
      return undefined;
    }

    const updateHeight = () => {
      const height = bannerRef.current ? bannerRef.current.offsetHeight : 0;
      root.style.setProperty('--demo-banner-height', `${height}px`);
    };

    updateHeight();
    let observer = null;
    if (typeof ResizeObserver !== 'undefined' && bannerRef.current) {
      observer = new ResizeObserver(updateHeight);
      observer.observe(bannerRef.current);
    }
    window.addEventListener('resize', updateHeight);

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('resize', updateHeight);
      root.style.setProperty('--demo-banner-height', '0px');
    };
  }, [minimized]);

  if (minimized) {
    return (
      <button
        type="button"
        className="demo-floating-badge"
        onClick={() => setMinimized(false)}
        title="Expand demo notice"
      >
        <Eye size={14} />
        DEMO VERSION
      </button>
    );
  }

  return (
    <div ref={bannerRef} className="demo-banner" role="status" aria-live="polite">
      <div className="demo-banner-main">
        <span className="demo-version-pill">
          <Eye size={12} />
          DEMO VERSION
        </span>
        <span className="demo-banner-text">{DEMO_STANDARD_NOTICE}</span>
      </div>
      <button
        type="button"
        className="demo-banner-toggle"
        onClick={() => setMinimized(true)}
      >
        Minimize
      </button>
    </div>
  );
}

export function DemoNoticeModal({ notice, onClose }) {
  useEffect(() => {
    if (!notice) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [notice, onClose]);

  if (!notice) return null;

  const isSimulated = notice.variant === 'simulated';

  return (
    <div
      className="demo-notice-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-notice-title"
    >
      <div className="demo-notice-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="demo-notice-header">
          <div className="demo-notice-title-wrap">
            <div className={`demo-notice-icon ${isSimulated ? 'simulated' : 'restricted'}`}>
              {isSimulated ? <Sparkles size={18} /> : <ShieldAlert size={18} />}
            </div>
            <h3 id="demo-notice-title">{notice.title}</h3>
          </div>
          <button
            type="button"
            className="demo-notice-close"
            onClick={onClose}
            aria-label="Close demo notice"
          >
            <X size={18} />
          </button>
        </div>
        <div className="demo-notice-body">{notice.message}</div>
        <div className="demo-notice-footer">
          <button type="button" className="demo-notice-btn" onClick={onClose}>
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}

export function DemoConfigErrorScreen({ reason }) {
  return (
    <div className="demo-config-error-screen" role="alert">
      <div className="demo-config-error-card">
        <div className="demo-notice-icon restricted">
          <AlertTriangle size={20} />
        </div>
        <h1>Demo Deployment Configuration Error</h1>
        <p>
          {reason ||
            'The demo environment configuration is missing or inconsistent. Access is blocked to prevent unintended behavior.'}
        </p>
        <p style={{ marginTop: '12px', fontSize: '12.5px' }}>
          Verify that <code>VITE_DEMO_MODE</code> and <code>VITE_APP_ENV</code> are configured consistently for this environment.
        </p>
      </div>
    </div>
  );
}
