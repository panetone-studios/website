import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { LandingPage } from './pages/LandingPage.jsx';
import { DesignPage } from './pages/DesignPage.jsx';
import { SiteShell } from './components/SiteShell.jsx';
import './theme.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<SiteShell />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/design" element={<DesignPage />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);
