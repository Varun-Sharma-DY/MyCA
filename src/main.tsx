import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter} from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import './theme-dark.palette.css';
import './theme-dark.css';
import './theme/theme';

// HashRouter (not BrowserRouter): the app is deployed as a static build with
// no server-side rewrite rules under our control, so hash-based routing
// (/#/compliance) guarantees direct navigation and browser refresh always
// work without any host configuration.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
