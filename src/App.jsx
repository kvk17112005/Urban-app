import { useEffect, useMemo } from 'react';
import legacyHtml from '../urban-spring/src/main/resources/static/index.html?raw';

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
  }, [legacy]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: legacy.styles }} />
      <div className="legacy-app" dangerouslySetInnerHTML={{ __html: legacy.body }} />
    </>
  );
}
