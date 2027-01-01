import { useEffect, useMemo } from 'react';
import legacyHtml from './legacy-index.html?raw';
import storefrontStyles from './styles.css?raw';
import homeStyles from './home.css?raw';
import authStyles from './auth.css?raw';
import cartStyles from './cart.css?raw';
import orderStyles from './orders.css?raw';
import accountStyles from './account.css?raw';
import partnerStyles from './partners.css?raw';
import adminStyles from './admin.css?raw';

import { enablePushNotifications, signInWithGoogle } from './firebase.js';

window.urbanSignInWithGoogle = signInWithGoogle;
window.urbanEnablePushNotifications = enablePushNotifications;
window.urbanGoogleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
window.urbanBackend = import.meta.env.VITE_BACKEND || 'spring';
window.urbanApiUrl = import.meta.env.VITE_API_URL || '';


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

  useEffect(() => {
    if (!window.urbanGoogleMapsApiKey || document.getElementById('urban-google-maps')) return;
    const script = document.createElement('script');
    script.id = 'urban-google-maps';
    script.async = true;
    script.defer = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(window.urbanGoogleMapsApiKey)}&libraries=places&callback=urbanGoogleMapsReady`;
    window.urbanGoogleMapsReady = () => window.dispatchEvent(new Event('urban-google-maps-ready'));
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    const credentialStyle = document.createElement('style');
    credentialStyle.textContent = `
      .demo-credentials{margin-top:4px;border-top:1px solid var(--line);padding-top:12px;display:grid;gap:8px}
      .demo-credentials h3{font-size:.9rem}
      .demo-credentials-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
      .demo-account{min-height:58px;text-align:left;padding:8px 10px;display:grid;gap:2px;line-height:1.25}
      .demo-account strong{font-size:.82rem}
      .demo-account small{color:var(--muted);font-size:.68rem;overflow-wrap:anywhere}
      @media(max-width:640px){.demo-credentials-grid{grid-template-columns:1fr}}
    `;
    document.head.appendChild(credentialStyle);

    const fillAccount = (email, password) => {
      const loginButton = [...document.querySelectorAll('.seg button')].find((button) => button.textContent.trim() === 'Login');
      loginButton?.click();
      window.setTimeout(() => {
        const emailInput = document.getElementById('lg-email');
        const passwordInput = document.getElementById('lg-pw');
        if (emailInput) emailInput.value = email;
        if (passwordInput) passwordInput.value = password;
        emailInput?.dispatchEvent(new Event('input', { bubbles: true }));
        passwordInput?.dispatchEvent(new Event('input', { bubbles: true }));
        window.setTimeout(() => {
          document.getElementById('authform')?.requestSubmit();
        }, 30);
      }, 20);
    };

    const addCredentials = () => {
      const modalBody = document.querySelector('.modal .body');
      if (!modalBody || modalBody.querySelector('.demo-credentials')) return;

      const panel = document.createElement('div');
      panel.className = 'demo-credentials';
      panel.innerHTML = `
        <h3>Demo accounts</h3>
        <div class="demo-credentials-grid">
          ${DEMO_ACCOUNTS.map(([label, email, password]) => `
            <button type="button" class="demo-account" data-email="${email}" data-password="${password}">
              <strong>${label}</strong>
              <small>${email}</small>
            </button>
          `).join('')}
        </div>
      `;
      panel.querySelectorAll('.demo-account').forEach((button) => {
        button.title = `Fill ${button.querySelector('strong').textContent} credentials`;
        button.addEventListener('click', () => fillAccount(
          button.dataset.email,
          button.dataset.password
        ));
      });
      modalBody.appendChild(panel);
    };

    addCredentials();
    const observer = new MutationObserver(addCredentials);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      credentialStyle.remove();
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: [legacy.styles, storefrontStyles, homeStyles, authStyles, cartStyles, orderStyles, accountStyles, partnerStyles, adminStyles].join('\n') }} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="legacy-app" dangerouslySetInnerHTML={{ __html: legacy.body }} />
    </>
  );
}
