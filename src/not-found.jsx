import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Backdrop from './components/Backdrop.jsx';
import './fonts.js';
import './styles.css';

// The 404 page, with the same animated background and glass style as the main page.
function NotFound() {
  return (
    <>
      <Backdrop />
      <main className="not-found">
        <div className="not-found-card card glass">
          <p className="not-found-code">404</p>
          <h1>This page doesn&apos;t exist</h1>
          <p className="not-found-text">The link might be old or mistyped.</p>
          <a className="pill glass" href="/">Back to main page</a>
        </div>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NotFound />
  </StrictMode>,
);
