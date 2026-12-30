import { useEffect, useMemo } from 'react';
import legacyHtml from '../urban-spring/src/main/resources/legacy-index.html?raw';
import storefrontStyles from './styles.css?raw';
import homeStyles from './home.css?raw';
import authStyles from './auth.css?raw';
import cartStyles from './cart.css?raw';
import orderStyles from './orders.css?raw';
import accountStyles from './account.css?raw';
import partnerStyles from './partners.css?raw';
import adminStyles from './admin.css?raw';

import { signInWithGoogle } from './firebase.js';

window.urbanSignInWithGoogle = signInWithGoogle;
window.urbanBackend = import.meta.env.VITE_BACKEND || 'spring';


function readLegacyPage(html) {
  const page = new DOMParser().parseFromString(html, 'text/html');
  const styles = [...page.querySelectorAll('style')]
    .map((style) => style.textContent)
    .join('\n');
  const scripts = [...page.querySelectorAll('script')]
    .map((script) => script.textContent)
    .filter(Boolean);
  page.querySelectorAll('style,script').forEach((node) => node.remove());

  return {
    styles,
    body: page.body.innerHTML,
    scripts
  };
}

export default function App() {
  const legacy = useMemo(() => readLegacyPage(legacyHtml), []);

  useEffect(() => {
    for (const script of legacy.scripts) {
      new Function(script)();
    }
    return () => window.__urbanCleanup?.();
  }, [legacy]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: [legacy.styles, storefrontStyles, homeStyles, authStyles, cartStyles, orderStyles, accountStyles, partnerStyles, adminStyles].join('\n') }} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="legacy-app" dangerouslySetInnerHTML={{ __html: legacy.body }} />
    </>
  );
}
