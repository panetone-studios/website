import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { LandingPage } from './pages/LandingPage.jsx';
import { DesignPage } from './pages/DesignPage.jsx';
import { SiteShell } from './components/index.js';
import { createI18n } from './locales/i18n.js';
import { readStoredLocale } from './locales/preference.js';
import './theme.css';

createI18n(readStoredLocale());

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Routes>
      <Route element={<SiteShell />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/design" element={<DesignPage />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);
