import { StrictMode, useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { SignalCore } from './design-system/visuals/SignalCore';
import { applyTheme } from './design-system/themes';
import { ThemeContext, type Theme } from './state/AppState';
import './design-system/visuals/visuals.css';
import './page.css';

function Showcase() {
  const [theme, setTheme] = useState<Theme>('dark');
  useLayoutEffect(() => applyTheme(theme), [theme]);
  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <ThemeContext.Provider value={theme}>
      <header>
        <span><img src="/favicon.svg" alt="" width="36" height="36" /> MIRRAGE</span>
        <button className="mxv-button" onClick={() => setTheme(next)}>Use {next} theme</button>
      </header>
      <main>
        <article>
          <small>CAPTURE THE FLAG / ON DEMAND</small>
          <h1>Find what<br />is <em>hidden.</em></h1>
          <p>Explore a private training environment, follow the clues and recover three flags. Arrange a session through the player portal.</p>
          <a href="https://www.themirrage.me/">Visit the player portal <span aria-hidden="true">↗</span></a>
        </article>
        <SignalCore compact={false} />
      </main>
      <footer>Interactive preview · The signal runs locally in your browser.</footer>
    </ThemeContext.Provider>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><Showcase /></StrictMode>);
