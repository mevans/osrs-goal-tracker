import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import { initAnalytics } from './analytics';
import { initPersistence } from './store/persistence';
import { initExampleSession } from './store/example-session';

initPersistence();
initExampleSession();
initAnalytics();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
